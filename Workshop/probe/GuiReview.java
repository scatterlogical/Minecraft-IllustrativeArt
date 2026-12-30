package illustrated.probe;

import com.mojang.blaze3d.platform.NativeImage;
import com.mojang.blaze3d.systems.RenderSystem;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import net.minecraft.client.Minecraft;
import net.minecraft.client.Screenshot;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.resources.metadata.gui.GuiSpriteScaling;
import net.minecraft.resources.ResourceLocation;

/** Draw the selected pack's sprites and loose sheet regions in Minecraft's own GUI pipeline. */
final class GuiReview {
    private record Draw(ResourceLocation texture, String variant, String mode, int sheetWidth, int sheetHeight,
                        int u, int v, int sourceWidth, int sourceHeight, int width, int height, int zoom) {
        static Draw parse(String line) throws IOException {
            String[] fields = line.split("\t");
            if (fields.length != 12) throw new IOException("Bad GUI row " + line);
            var row = new Draw(ResourceLocation.parse(fields[0]), fields[1], fields[2],
                Integer.parseInt(fields[3]), Integer.parseInt(fields[4]), Integer.parseInt(fields[5]),
                Integer.parseInt(fields[6]), Integer.parseInt(fields[7]), Integer.parseInt(fields[8]),
                Integer.parseInt(fields[9]), Integer.parseInt(fields[10]), Integer.parseInt(fields[11]));
            if (row.u < 0 || row.v < 0 || row.width <= 0 || row.height <= 0 || row.zoom < 1 || row.zoom > 2
                || row.sourceWidth < 1 || row.sourceHeight < 1 || row.u + row.sourceWidth > row.sheetWidth
                || row.v + row.sourceHeight > row.sheetHeight) {
                throw new IOException("Bad GUI bounds " + line);
            }
            return row;
        }

        String paint(Minecraft client, GuiGraphics graphics) {
            if (mode.equals("loose")) {
                var file = texture.withPath("textures/" + texture.getPath() + ".png");
                if (client.getResourceManager().getResource(file).isEmpty()) return "missing_file";
                graphics.blit(file, 0, 0, width, height, (float) u, (float) v,
                    sourceWidth, sourceHeight, sheetWidth, sheetHeight);
                return "loose";
            }
            var key = texture.withPath(texture.getPath().substring("gui/sprites/".length()));
            var atlas = client.getGuiSprites();
            var sprite = atlas.getSprite(key);
            if (!key.equals(sprite.contents().name())) return "missing_sprite";
            graphics.blitSprite(key, 0, 0, width, height);
            var scaling = atlas.getSpriteScaling(sprite);
            if (scaling instanceof GuiSpriteScaling.NineSlice) return "nine_slice";
            if (scaling instanceof GuiSpriteScaling.Tile) return "tile";
            if (scaling instanceof GuiSpriteScaling.Stretch) return "stretch";
            return "unknown_scaling";
        }
    }

    private final List<Draw> draws = new ArrayList<>();
    private final List<String> results = new ArrayList<>();
    private Path output;
    private int cursor;
    private int pageNumber;

    void load(Path directory) throws IOException {
        Path plan = Path.of("gui-plan.tsv");
        if (!Files.isRegularFile(plan)) return;
        output = directory;
        for (String line : Files.readAllLines(plan).stream().skip(1).toList()) {
            draws.add(Draw.parse(line));
        }
        if (draws.isEmpty()) throw new IOException("Empty GUI plan");
        results.add("id\tvariant\tresult\tpage\tx\ty\twidth\theight");
    }

    boolean pending() {
        return cursor < draws.size();
    }

    void page(Minecraft client, GuiGraphics screen) throws IOException {
        if (client.getWindow().getGuiScale() != 1) throw new IOException("Require GUI scale 1");
        int screenWidth = screen.guiWidth();
        int screenHeight = screen.guiHeight();
        String file = "gui-" + pageNumber++ + ".png";
        screen.flush();
        RenderSystem.clear(256, Minecraft.ON_OSX);
        RenderSystem.setShaderColor(1, 1, 1, 1);
        screen.fill(0, 0, screenWidth, screenHeight, 0xff36414d);
        screen.flush();
        RenderSystem.clear(256, Minecraft.ON_OSX);
        RenderSystem.enableBlend();
        RenderSystem.defaultBlendFunc();
        var graphics = new GuiGraphics(client, client.renderBuffers().bufferSource());
        int x = 2;
        int y = 2;
        int lineHeight = 0;
        while (pending()) {
            var draw = draws.get(cursor);
            int width = draw.width * draw.zoom;
            int height = draw.height * draw.zoom;
            if (width + 4 > screenWidth || height + 4 > screenHeight) {
                throw new IOException("GUI cell too large " + draw);
            }
            if (x + width + 2 > screenWidth) {
                y += lineHeight + 4;
                x = 2;
                lineHeight = 0;
            }
            if (y + height + 2 > screenHeight) break;
            graphics.pose().pushPose();
            String result;
            try {
                graphics.pose().translate(x, y, 0);
                graphics.pose().scale(draw.zoom, draw.zoom, 1);
                result = draw.paint(client, graphics);
            } catch (RuntimeException error) {
                result = "render_error:" + error.getClass().getSimpleName();
                System.err.println("GUI probe " + draw.texture + " " + error);
            } finally {
                graphics.pose().popPose();
            }
            results.add(draw.texture + "\t" + draw.variant + "\t" + result + "\t" + file + "\t" + x + "\t" + y
                + "\t" + width + "\t" + height);
            x += width + 4;
            lineHeight = Math.max(lineHeight, height);
            cursor++;
        }
        graphics.flush();
        RenderSystem.disableBlend();
        try (NativeImage image = Screenshot.takeScreenshot(client.getMainRenderTarget())) {
            image.writeToFile(output.resolve(file));
        }
        if (!pending()) Files.write(output.resolve("gui.tsv"), results);
    }
}
