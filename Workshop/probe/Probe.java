package illustrated.probe;

import com.mojang.blaze3d.platform.NativeImage;
import com.mojang.blaze3d.systems.RenderSystem;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.zip.ZipFile;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.inventory.InventoryMenu;
import net.minecraft.client.Minecraft;
import net.minecraft.client.Screenshot;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.gui.screens.TitleScreen;
import net.minecraft.client.renderer.texture.MissingTextureAtlasSprite;
import net.minecraft.client.resources.model.BakedModel;
import net.minecraft.core.Direction;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.util.RandomSource;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.block.state.BlockState;
import net.neoforged.api.distmarker.Dist;
import net.neoforged.fml.common.Mod;
import net.neoforged.neoforge.client.event.ScreenEvent;
import net.neoforged.neoforge.common.NeoForge;

@Mod(value = "illustrated_probe", dist = Dist.CLIENT)
public final class Probe {
    private final Path output = Path.of("probe");
    private final List<String> rows = new ArrayList<>();
    private final List<ItemStack> items = new ArrayList<>();
    private final GuiReview gui = new GuiReview();
    private int remaining = Integer.getInteger("illustrated.reloads", 0);
    private java.util.concurrent.CompletableFuture<Void> reload;
    private int cursor;
    private boolean started;
    private boolean done;

    public Probe() {
        if (Boolean.getBoolean("illustrated.probe")) {
            NeoForge.EVENT_BUS.addListener(this::capture);
        }
    }

    private String inspect(BakedModel model, BlockState state) {
        if (model == Minecraft.getInstance().getModelManager().getMissingModel()) return "missing_model";
        if (model.isCustomRenderer()) return "custom";
        int count = 0;
        for (int index = -1; index < 6; index++) {
            Direction side = index < 0 ? null : Direction.values()[index];
            for (var quad : model.getQuads(state, side, RandomSource.create(42),
                    net.neoforged.neoforge.client.model.data.ModelData.EMPTY, null)) {
                if (quad.getSprite().contents().name().equals(MissingTextureAtlasSprite.getLocation())) {
                    return "missing_sprite";
                }
                count++;
            }
        }
        return count == 0 ? "dynamic_or_empty" : "quads";
    }

    private void resources(Minecraft client, Set<String> targets) throws IOException {
        var manager = client.getResourceManager();
        var atlas = client.getTextureAtlas(InventoryMenu.BLOCK_ATLAS);
        List<String> checks = new ArrayList<>();
        checks.add("id\tprovider\twidth\theight\tatlas");
        for (String target : targets) {
            String prefix = "assets/" + target + "/";
            try (ZipFile pack = new ZipFile("resourcepacks/" + target + ".zip")) {
                for (var file : pack.stream().toList()) {
                    String name = file.getName();
                    if (!name.startsWith(prefix) || !name.endsWith(".png")) continue;
                    var id = ResourceLocation.fromNamespaceAndPath(target, name.substring(prefix.length()));
                    var resource = manager.getResource(id);
                    if (resource.isEmpty()) {
                        checks.add(id + "\tmissing\t0\t0\t-");
                        continue;
                    }
                    var source = resource.get();
                    String path = id.getPath();
                    var sprite = id.withPath(path.substring("textures/".length(), path.length() - 4));
                    boolean stitched = atlas.apply(sprite).contents().name().equals(sprite);
                    try (var stream = source.open(); NativeImage image = NativeImage.read(stream)) {
                        checks.add(id + "\t" + source.sourcePackId() + "\t" + image.getWidth() + "\t"
                            + image.getHeight() + "\t" + stitched);
                    } catch (IOException error) {
                        checks.add(id + "\tdecode_error\t0\t0\t-");
                    }
                }
            }
        }
        Files.write(output.resolve("resources.tsv"), checks);
    }

    private void inventory(Minecraft client) throws IOException {
        Files.createDirectories(output);
        var targets = Set.of(System.getProperty("illustrated.mods").split(","));
        var selected = client.getResourcePackRepository().getSelectedIds();
        Files.write(output.resolve("packs.txt"), selected);
        if (!Boolean.getBoolean("illustrated.baseline")) {
            resources(client, targets);
            for (String target : targets) {
                if (!selected.contains("file/" + target + ".zip")) {
                    throw new IOException("Inactive pack " + target);
                }
            }
        }
        Files.writeString(output.resolve("renderer.txt"), org.lwjgl.opengl.GL11.glGetString(7937));
        rows.add("kind\tid\tresult\tpage\tx\ty");
        for (var entry : BuiltInRegistries.BLOCK.entrySet()) {
            var id = entry.getKey().location();
            if (!targets.contains(id.getNamespace())) continue;
            for (var state : entry.getValue().getStateDefinition().getPossibleStates()) {
                String result;
                try {
                    result = inspect(client.getBlockRenderer().getBlockModel(state), state);
                } catch (RuntimeException error) {
                    result = "inspect_error:" + error.getClass().getSimpleName();
                }
                rows.add("state\t" + id + " " + state + "\t" + result + "\t-\t-\t-");
            }
        }
        for (var entry : BuiltInRegistries.ITEM.entrySet()) {
            if (targets.contains(entry.getKey().location().getNamespace())) {
                items.add(new ItemStack(entry.getValue()));
            }
        }
        items.sort(java.util.Comparator.comparing(stack -> BuiltInRegistries.ITEM.getKey(stack.getItem())));
        gui.load(output);
        started = true;
    }

    private void capture(ScreenEvent.Render.Post event) {
        var client = Minecraft.getInstance();
        if (done || client.getOverlay() != null) return;
        String screen = event.getScreen().getClass().getName();
        // Deep Seas displays a notice before the menu. Render over it without accepting or dismissing it.
        if (!(event.getScreen() instanceof TitleScreen)
                && !screen.equals("com.maxenonyme.createsubmarine.submarine.client.DeepSeasSafetyScreen")) return;
        try {
            if (reload != null) {
                if (!reload.isDone()) return;
                reload.join();
                reload = null;
                Files.writeString(output.resolve("reload-" + remaining + ".txt"), "complete");
            }
            if (remaining > 0) {
                remaining--;
                Files.createDirectories(output);
                reload = client.reloadResourcePacks();
                return;
            }
            if (!started) {
                System.out.println("Capture screen " + screen);
                inventory(client);
            }
            if (gui.pending()) {
                gui.page(client, event.getGuiGraphics());
                return;
            }
            if (cursor < items.size()) page(client, event.getGuiGraphics());
            if (cursor == items.size()) {
                Files.write(output.resolve("index.tsv"), rows);
                done = true;
                client.stop();
            }
        } catch (Exception error) {
            done = true;
            error.printStackTrace();
            client.stop();
        }
    }

    private void page(Minecraft client, GuiGraphics screen) throws IOException {
        int width = screen.guiWidth();
        int height = screen.guiHeight();
        int columns = width / 64;
        int capacity = columns * (height / 64);
        if (capacity == 0 || client.getWindow().getGuiScale() != 1) throw new IOException("Require GUI scale 1");
        String file = "page-" + cursor / capacity + ".png";
        screen.flush();
        RenderSystem.clear(256, Minecraft.ON_OSX);
        screen.fill(0, 0, width, height, 0xff36414d);
        screen.flush();
        RenderSystem.clear(256, Minecraft.ON_OSX);
        for (int slot = 0; slot < capacity && cursor < items.size(); slot++, cursor++) {
            var stack = items.get(cursor);
            var id = BuiltInRegistries.ITEM.getKey(stack.getItem());
            int x = slot % columns * 64;
            int y = slot / columns * 64;
            String result;
            var graphics = new GuiGraphics(client, client.renderBuffers().bufferSource());
            try {
                graphics.pose().translate(x + 8, y + 8, 0);
                graphics.pose().scale(3, 3, 1);
                result = inspect(client.getItemRenderer().getModel(stack, null, null, 0), null);
                graphics.renderItem(stack, 0, 0);
            } catch (RuntimeException error) {
                result = "render_error:" + error.getClass().getSimpleName();
                System.err.println("Probe " + id + " " + error);
            }
            rows.add("item\t" + id + "\t" + result + "\t" + file + "\t" + x + "\t" + y);
        }
        screen.flush();
        try (NativeImage image = Screenshot.takeScreenshot(client.getMainRenderTarget())) {
            image.writeToFile(output.resolve(file));
        }
    }
}
