package illustrated.world;

import com.mojang.blaze3d.platform.NativeImage;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import net.minecraft.client.Minecraft;
import net.minecraft.client.Screenshot;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;
import net.minecraft.client.renderer.RenderType;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.MinecraftServer;
import net.minecraft.util.RandomSource;
import net.minecraft.world.inventory.InventoryMenu;
import net.minecraft.world.Difficulty;
import net.minecraft.world.level.GameRules;
import net.minecraft.world.level.GameType;
import net.minecraft.world.level.LevelSettings;
import net.minecraft.world.level.WorldDataConfiguration;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.block.state.properties.BlockStateProperties;
import net.minecraft.world.level.block.state.properties.DoubleBlockHalf;
import net.minecraft.world.level.levelgen.WorldOptions;
import net.minecraft.world.level.levelgen.presets.WorldPresets;
import net.minecraft.world.level.material.Fluid;
import net.minecraft.world.level.material.Fluids;
import net.neoforged.api.distmarker.Dist;
import net.neoforged.fml.common.Mod;
import net.neoforged.neoforge.capabilities.Capabilities;
import net.neoforged.neoforge.client.event.RenderFrameEvent;
import net.neoforged.neoforge.client.event.ScreenEvent;
import net.neoforged.neoforge.client.extensions.common.IClientFluidTypeExtensions;
import net.neoforged.neoforge.client.model.data.ModelData;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.common.extensions.IBlockGetterExtension;
import net.neoforged.neoforge.common.extensions.ILevelExtension;
import net.neoforged.neoforge.fluids.FluidStack;
import net.neoforged.neoforge.fluids.capability.IFluidHandler;

@Mod(value = "illustrated_world_probe", dist = Dist.CLIENT)
public final class WorldProbe {
    private final Path output = Path.of("world-probe");
    private final String world = "Illustrated-" + UUID.randomUUID();
    private final List<String> evidence = new ArrayList<>();
    private final Set<String> providers = new LinkedHashSet<>();
    private final Set<ResourceLocation> uncached = new LinkedHashSet<>();
    private final Set<String> layers = new LinkedHashSet<>();
    private final List<List<String>> pages = new ArrayList<>();
    private final int captures = Integer.getInteger("illustrated.samples", 1);
    private final Exercises exercises = new Exercises();
    private InventoryView inventory;
    private final List<String> exerciseResults = new ArrayList<>();
    private int page;
    private int captureIndex;
    private int frames;
    private long readyAt;
    private boolean started;
    private boolean scheduled;
    private volatile boolean placed;
    private volatile Throwable failed;

    public WorldProbe() {
        if (Boolean.getBoolean("illustrated.world")) {
            NeoForge.EVENT_BUS.addListener(this::start);
            NeoForge.EVENT_BUS.addListener(this::capture);
        }
    }

    private void start(ScreenEvent.Render.Post event) {
        var client = Minecraft.getInstance();
        var screen = event.getScreen();
        if (started || client.getOverlay() != null) return;
        // Deep Seas replaces the title screen. Keep the notice as the return screen without acknowledging it.
        if (!(screen instanceof TitleScreen) && !screen.getClass().getName().equals(
                "com.maxenonyme.createsubmarine.submarine.client.DeepSeasSafetyScreen")) return;
        started = true;
        try {
            Files.createDirectory(output);
            var selected = client.getResourcePackRepository().getSelectedIds();
            Files.write(output.resolve("packs.txt"), selected);
            var targets = Set.copyOf(Files.readAllLines(Path.of("namespaces.txt")));
            for (String mod : Files.readAllLines(Path.of("required.txt"))) {
                if (!selected.contains("file/" + mod + ".zip")) throw new IOException("Inactive pack " + mod);
            }
            Files.writeString(output.resolve("renderer.txt"), org.lwjgl.opengl.GL11.glGetString(7937));
            for (String line : Files.readAllLines(Path.of("pages.txt"))) {
                if (line.isBlank()) continue;
                var ids = List.of(line.split(" "));
                if (ids.size() > 4) throw new IOException("Four samples per scene maximum");
                pages.add(ids);
            }
            if (pages.isEmpty() || pages.size() > 47) throw new IOException("Require 1 to 47 scenes per world");
            evidence.add("image\tslot\trequested\tobserved\tblock_entity\tfluid\tstate");
            providers.add("sample\tsource\tsprite\tprovider\tstitched");
            exerciseResults.add("image\tslot\trequest\tobserved");
            uncached.addAll(client.getResourceManager().listResources("textures", id ->
                targets.contains(id.getNamespace()) && id.getPath().endsWith(".png")).keySet());
            cached(client, "title", "cached_title");
            if (Boolean.getBoolean("illustrated.layers")) traceLayers(client, targets);
            client.tell(() -> create(client, screen));
        } catch (Exception error) {
            error.printStackTrace();
            client.stop();
        }
    }

    private void create(Minecraft client, Screen title) {
        var rules = new GameRules();
        rules.getRule(GameRules.RULE_DOMOBSPAWNING).set(false, null);
        rules.getRule(GameRules.RULE_WEATHER_CYCLE).set(false, null);
        rules.getRule(GameRules.RULE_DAYLIGHT).set(false, null);
        rules.getRule(GameRules.RULE_RANDOMTICKING).set(0, null);
        rules.getRule(GameRules.RULE_SPAWN_CHUNK_RADIUS).set(0, null);
        var settings = new LevelSettings(world, GameType.SPECTATOR, false, Difficulty.PEACEFUL,
            true, rules, WorldDataConfiguration.DEFAULT);
        client.options.hideGui = true;
        client.createWorldOpenFlows().createFreshLevel(world, settings, new WorldOptions(42L, false, false),
            access -> access.registryOrThrow(Registries.WORLD_PRESET).getHolderOrThrow(WorldPresets.FLAT)
                .value().createWorldDimensions(), title);
    }

    private BlockPos position(int slot) {
        int x = 3 + slot * 3;
        if (pages.get(page).get(0).contains("=")) x = switch (slot) {
            case 0 -> 2;
            case 1 -> 5;
            case 2 -> 8;
            default -> 12;
        };
        return new BlockPos(x, 80 + page * 5, 7);
    }

    private BlockState sample(String id) {
        var block = BuiltInRegistries.BLOCK.get(ResourceLocation.parse(id));
        var state = block.defaultBlockState();
        for (var property : List.of(BlockStateProperties.HORIZONTAL_FACING, BlockStateProperties.FACING)) {
            if (state.hasProperty(property)) state = state.setValue(property, Direction.SOUTH);
        }
        if (id.equals("morered:red_alloy_wire")) state = state.setValue(BlockStateProperties.DOWN, true);
        if (id.equals("morered:and_2_gate")) state = state.setValue(BlockStateProperties.FACING, Direction.DOWN);
        if (id.startsWith("undergarden:") && id.endsWith("gronglet")) {
            state = state.setValue(BlockStateProperties.FACING, Direction.UP);
        }
        if (id.equals("twilightforest:blue_force_field")) {
            state = state.setValue(BlockStateProperties.UP, true).setValue(BlockStateProperties.DOWN, true);
        }
        return state;
    }

    private IFluidHandler tank(ILevelExtension level, BlockPos pos) {
        return level.getCapability(Capabilities.FluidHandler.BLOCK, pos, null);
    }

    private boolean wall(String id) {
        return (id.contains("glass") && !id.endsWith("_door")) || id.contains("_planks_") || id.startsWith("chisel:")
            || id.equals("twilightforest:blue_force_field")
            || id.matches("chipped:(bordered|brick_bordered)_.*");
    }

    private void place(MinecraftServer server, UUID playerId) {
        try {
            var level = server.overworld();
            var player = server.getPlayerList().getPlayer(playerId);
            level.setDayTime(6000L);
            var ids = pages.get(page);
            for (int x = 0; x < 16; x++) {
                for (int z = 3; z < 12; z++) {
                    var support = z == 7 ? Blocks.GRAY_CONCRETE : Blocks.QUARTZ_BLOCK;
                    var floor = new BlockPos(x, position(0).getY() - 1, z);
                    level.setBlock(floor, support.defaultBlockState(), 2);
                }
            }
            for (int slot = 0; slot < ids.size(); slot++) {
                var origin = position(slot);
                if (ids.get(slot).startsWith("item=")) {
                    InventoryView.supply(player, slot, ids.get(slot));
                    continue;
                }
                if (ids.get(slot).contains("=")) {
                    exercises.place(level, origin, ids.get(slot));
                    continue;
                }
                String[] request = ids.get(slot).split("@");
                String id = request[0];
                var state = sample(id);
                if (state.is(Blocks.AIR)) continue;
                boolean wall = wall(id);
                if (!state.getFluidState().isEmpty()) {
                    for (var direction : Direction.Plane.HORIZONTAL) {
                        level.setBlock(origin.relative(direction), Blocks.GLASS.defaultBlockState(), 2);
                    }
                }
                // Standalone Integrated Dynamics parts can cull the top face of a solid support.
                if (id.startsWith("integrated") && id.contains(":part_")) {
                    level.setBlock(origin.below(), Blocks.TINTED_GLASS.defaultBlockState(), 2);
                }
                int extent = wall ? 2 : 1;
                // Suppress neighbour recalculation so isolated multipart and connected samples keep their states.
                for (int y = 0; y < extent; y++) {
                    for (int x = 0; x < extent; x++) {
                        var placedState = state;
                        if (wall && state.hasProperty(BlockStateProperties.EAST)
                                && state.hasProperty(BlockStateProperties.WEST)) {
                            placedState = state.setValue(BlockStateProperties.EAST, x == 0)
                                .setValue(BlockStateProperties.WEST, x == 1);
                        }
                        level.setBlock(origin.offset(x, y, 0), placedState, 18);
                    }
                }
                if (state.hasProperty(BlockStateProperties.DOUBLE_BLOCK_HALF)) {
                    var upper = state.setValue(BlockStateProperties.DOUBLE_BLOCK_HALF, DoubleBlockHalf.UPPER);
                    level.setBlock(origin.above(), upper, 18);
                }
                if (request.length == 2) {
                    var handler = tank((ILevelExtension) level, origin);
                    var fluid = BuiltInRegistries.FLUID.get(ResourceLocation.parse(request[1]));
                    if (handler == null || handler.fill(new FluidStack(fluid, 8000),
                            IFluidHandler.FluidAction.EXECUTE) == 0) {
                        throw new IllegalStateException("Cannot fill " + ids.get(slot));
                    }
                }
            }
            boolean exercise = ids.get(0).contains("=");
            player.connection.teleport(8.5, position(0).getY() + 2.0, exercise ? 13.1 : 12.1, 180.0f,
                exercise ? 22.0f : 29.0f);
            placed = true;
        } catch (Throwable error) {
            failed = error;
        }
    }

    private void capture(RenderFrameEvent.Post event) {
        var client = Minecraft.getInstance();
        if (failed != null) {
            failed.printStackTrace();
            client.stop();
            return;
        }
        if (!started || page >= pages.size() || client.level == null || client.player == null
                || (client.screen != null && client.screen != inventory) || client.getOverlay() != null) return;
        var server = client.getSingleplayerServer();
        if (server == null || !server.getWorldData().getLevelName().equals(world)) return;
        if (!scheduled) {
            scheduled = true;
            var uuid = client.player.getUUID();
            server.execute(() -> place(server, uuid));
            return;
        }
        if (!placed || Math.abs(client.player.getY() - position(0).getY() - 2) > 0.1
                || !client.level.getBlockState(position(0).below().west()).is(Blocks.GRAY_CONCRETE)) return;
        if (pages.get(page).get(0).startsWith("item=")) {
            if (inventory == null) {
                inventory = new InventoryView(pages.get(page));
                client.setScreen(inventory);
                return;
            }
            if (!inventory.ready()) return;
        }
        if (frames++ == 0) readyAt = System.nanoTime();
        long elapsed = System.nanoTime() - readyAt;
        if (frames < 8 || elapsed < 1_000_000_000L + 350_000_000L * captureIndex) return;
        try {
            if (!save(client)) return;
            if (++captureIndex < captures) return;
            captureIndex = 0;
            page++;
            frames = 0;
            placed = scheduled = false;
            if (page == pages.size()) {
                Files.writeString(output.resolve("complete.txt"), world);
                client.stop();
            }
        } catch (Exception error) {
            failed = error;
        }
    }

    private void cached(Minecraft client, String sample, String source) {
        // The two-argument lookup returns its fallback without requesting a new texture.
        var textures = client.getTextureManager();
        uncached.removeIf(path -> {
            if (textures.getTexture(path, null) == null) return false;
            var provider = client.getResourceManager().getResource(path)
                .map(resource -> resource.sourcePackId()).orElse("unresolved");
            String relative = path.getPath().substring("textures/".length(), path.getPath().length() - 4);
            providers.add(String.join("\t", sample, source, path.withPath(relative).toString(), provider, "-"));
            return true;
        });
    }

    private String layerName(RenderType layer) {
        if (layer == RenderType.cutout()) return "cutout";
        if (layer == RenderType.cutoutMipped()) return "cutout_mipped";
        if (layer == RenderType.translucent()) return "translucent";
        if (layer == RenderType.solid()) return "solid";
        return "other";
    }

    private void traceLayers(Minecraft client, Set<String> targets) throws IOException {
        layers.add("mode\tblock\tlayer\tsprite");
        for (var entry : BuiltInRegistries.BLOCK.entrySet()) {
            var id = entry.getKey().location();
            if (!targets.contains(id.getNamespace())) continue;
            try {
                var state = entry.getValue().defaultBlockState();
                var model = client.getBlockRenderer().getBlockModel(state);
                var data = ModelData.EMPTY;
                int count = 0;
                for (var layer : model.getRenderTypes(state, RandomSource.create(42), data)) {
                    for (int index = -1; index < 6; index++) {
                        var direction = index < 0 ? null : Direction.values()[index];
                        for (var quad : model.getQuads(state, direction, RandomSource.create(42), data, layer)) {
                            var sprite = quad.getSprite().contents().name();
                            layers.add("default\t" + id + "\t" + layerName(layer) + "\t" + sprite);
                            count++;
                        }
                    }
                }
                if (count == 0) layers.add("default\t" + id + "\tno_quads\t-");
            } catch (RuntimeException error) {
                layers.add("default\t" + id + "\tinspect_error\t" + error.getClass().getSimpleName());
            }
        }
        Files.write(output.resolve("layers.tsv"), layers);
    }

    private void sprite(Minecraft client, String sample, String source, ResourceLocation id) {
        if (id == null) return;
        var path = id.withPath("textures/" + id.getPath() + ".png");
        var provider = client.getResourceManager().getResource(path)
            .map(resource -> resource.sourcePackId()).orElse("unresolved");
        var actual = client.getTextureAtlas(InventoryMenu.BLOCK_ATLAS).apply(id).contents().name();
        providers.add(String.join("\t", sample, source, id.toString(), provider, Boolean.toString(actual.equals(id))));
    }

    private void inspect(Minecraft client, String sample, BlockPos pos, BlockState state, Fluid fluid) {
        try {
            var model = client.getBlockRenderer().getBlockModel(state);
            var base = ((IBlockGetterExtension) client.level).getModelData(pos);
            var data = model.getModelData(client.level, pos, state, base);
            long seed = state.getSeed(pos);
            Set<ResourceLocation> sprites = new LinkedHashSet<>();
            for (var layer : model.getRenderTypes(state, RandomSource.create(seed), data)) {
                for (int index = -1; index < 6; index++) {
                    var direction = index < 0 ? null : Direction.values()[index];
                    for (var quad : model.getQuads(state, direction, RandomSource.create(seed), data, layer)) {
                        var sprite = quad.getSprite().contents().name();
                        sprites.add(sprite);
                        if (!layers.isEmpty()) {
                            layers.add("placed\t" + sample + "\t" + layerName(layer) + "\t" + sprite);
                        }
                    }
                }
            }
            for (var id : sprites) sprite(client, sample, "quad", id);
            if (sprites.isEmpty()) providers.add(sample + "\tno_quads\t-\t-\t-");
            if (fluid != Fluids.EMPTY) {
                var textures = IClientFluidTypeExtensions.of(fluid);
                var stack = new FluidStack(fluid, 1000);
                sprite(client, sample, "still", textures.getStillTexture(stack));
                sprite(client, sample, "flow", textures.getFlowingTexture(stack));
                sprite(client, sample, "overlay", textures.getOverlayTexture(stack));
            }
        } catch (RuntimeException error) {
            providers.add(sample + "\tinspect_error\t-\t" + error.getClass().getSimpleName() + "\t-");
            System.err.println("World sprite inspection " + sample + " " + error);
        }
    }

    private boolean platformVisible(NativeImage image) {
        // A newly placed floor may be readable on the client before the chunk mesh reaches the framebuffer.
        // Require a visible portion of the dark concrete strip under the subjects for this fixed camera.
        int markers = 0;
        int probes = 0;
        for (int y = image.getHeight() * 52 / 100; y < image.getHeight() * 68 / 100; y += 4) {
            for (int x = 0; x < image.getWidth(); x += 4) {
                int pixel = image.getPixelRGBA(x, y);
                int red = pixel & 255;
                int green = (pixel >> 8) & 255;
                int blue = (pixel >> 16) & 255;
                int high = Math.max(red, Math.max(green, blue));
                int low = Math.min(red, Math.min(green, blue));
                if (low >= 16 && high <= 96 && high - low <= 20) markers++;
                probes++;
            }
        }
        return markers * 100 >= probes;
    }

    private boolean save(Minecraft client) throws IOException {
        String suffix = captureIndex == 0 ? "" : "-" + captureIndex;
        String filename = "scene-" + page + suffix + ".png";
        try (NativeImage image = Screenshot.takeScreenshot(client.getMainRenderTarget())) {
            if (!platformVisible(image)) return false;
            image.writeToFile(output.resolve(filename));
        }
        cached(client, filename, "cached_world");
        var ids = pages.get(page);
        for (int slot = 0; slot < ids.size(); slot++) {
            var pos = position(slot);
            if (ids.get(slot).startsWith("item=")) {
                var observed = inventory.observed(slot);
                if (!ids.get(slot).equals("item=" + observed)) throw new IOException("Inventory mismatch");
                var textures = inventory.sprites(client, slot);
                if (textures.isEmpty()) throw new IOException("Missing item sprites for " + observed);
                for (var texture : textures) sprite(client, ids.get(slot), "inventory_quad", texture);
                exerciseResults.add(String.join("\t", filename, Integer.toString(slot), ids.get(slot), observed));
                continue;
            }
            if (ids.get(slot).contains("=")) {
                String sample = ids.get(slot);
                List<BlockPos> locations = new ArrayList<>();
                String result = exercises.verify(client, pos, sample, locations);
                for (var location : locations) {
                    inspect(client, sample, location, client.level.getBlockState(location), Fluids.EMPTY);
                }
                exerciseResults.add(String.join("\t", filename, Integer.toString(slot), sample, result));
                continue;
            }
            var state = client.level.getBlockState(pos);
            var entity = client.level.getBlockEntity(pos);
            var fluid = state.getFluidState().getType();
            if (ids.get(slot).contains("@")) {
                var handler = tank((ILevelExtension) client.level, pos);
                if (handler != null && handler.getTanks() > 0) fluid = handler.getFluidInTank(0).getFluid();
            }
            if (!state.is(Blocks.AIR)) {
                String sample = ids.get(slot);
                inspect(client, sample, pos, state, fluid);
                boolean wall = wall(sample.split("@")[0]);
                int height = wall || state.hasProperty(BlockStateProperties.DOUBLE_BLOCK_HALF) ? 2 : 1;
                for (int y = 0; y < height; y++) {
                    for (int x = 0; x < (wall ? 2 : 1); x++) {
                        if (x == 0 && y == 0) continue;
                        var secondary = pos.offset(x, y, 0);
                        var neighbour = client.level.getBlockState(secondary);
                        if (neighbour.is(state.getBlock())) inspect(client, sample, secondary, neighbour, Fluids.EMPTY);
                    }
                }
            }
            evidence.add(String.join("\t", filename, Integer.toString(slot), ids.get(slot),
                BuiltInRegistries.BLOCK.getKey(state.getBlock()).toString(),
                entity == null ? "-" : BuiltInRegistries.BLOCK_ENTITY_TYPE.getKey(entity.getType()).toString(),
                BuiltInRegistries.FLUID.getKey(fluid).toString(), state.toString()));
        }
        Files.write(output.resolve("index.tsv"), evidence);
        Files.write(output.resolve("exercises.tsv"), exerciseResults);
        Files.write(output.resolve("providers.tsv"), providers);
        if (!layers.isEmpty()) Files.write(output.resolve("layers.tsv"), layers);
        System.out.println("World capture " + filename + " " + ids);
        return true;
    }
}
