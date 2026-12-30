package illustrated.world;

import java.util.List;
import java.util.LinkedHashSet;
import java.util.Set;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.core.Direction;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.network.chat.Component;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.util.RandomSource;
import net.minecraft.world.item.ItemStack;
import net.neoforged.neoforge.client.model.data.ModelData;

// Inventory predicates that consult server config can only run after the integrated world loads.
final class InventoryView extends Screen {
    private final List<String> samples;
    private boolean rendered;

    InventoryView(List<String> samples) {
        super(Component.literal("In-world item checks"));
        this.samples = samples;
    }

    static void supply(ServerPlayer player, int slot, String sample) {
        var id = ResourceLocation.parse(sample.substring("item=".length()));
        var item = BuiltInRegistries.ITEM.getOptional(id).orElseThrow();
        player.getInventory().setItem(slot, item.getDefaultInstance());
        player.inventoryMenu.broadcastChanges();
    }

    ItemStack stack(int slot) {
        return minecraft.player.getInventory().getItem(slot);
    }

    String observed(int slot) {
        return BuiltInRegistries.ITEM.getKey(stack(slot).getItem()).toString();
    }

    boolean ready() {
        return rendered;
    }

    @Override
    public boolean isPauseScreen() {
        return false;
    }

    @Override
    public void render(GuiGraphics graphics, int mouseX, int mouseY, float partialTick) {
        rendered = false;
        for (int slot = 0; slot < samples.size(); slot++) {
            if (!samples.get(slot).equals("item=" + observed(slot))) return;
        }
        for (int slot = 0; slot < samples.size(); slot++) {
            int center = width / 2 + (slot * 2 + 1 - samples.size()) * 105;
            int middle = height / 2 - 70;
            graphics.fill(center - 78, middle - 78, center + 78, middle + 78, 0xff36414d);
            graphics.pose().pushPose();
            graphics.pose().translate(center - 64, middle - 64, 0);
            graphics.pose().scale(8, 8, 1);
            graphics.renderItem(stack(slot), 0, 0);
            graphics.pose().popPose();
        }
        graphics.flush();
        rendered = true;
    }

    Set<ResourceLocation> sprites(Minecraft client, int slot) {
        var model = client.getItemRenderer().getModel(stack(slot), client.level, client.player, 0);
        if (model == client.getModelManager().getMissingModel()) {
            throw new IllegalStateException("Missing model " + observed(slot));
        }
        Set<ResourceLocation> result = new LinkedHashSet<>();
        for (int index = -1; index < 6; index++) {
            var side = index < 0 ? null : Direction.values()[index];
            for (var quad : model.getQuads(null, side, RandomSource.create(42), ModelData.EMPTY, null)) {
                result.add(quad.getSprite().contents().name());
            }
        }
        return result;
    }
}
