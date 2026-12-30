package illustrated.world;

import com.mojang.blaze3d.platform.NativeImage;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import net.minecraft.client.Minecraft;
import net.minecraft.client.Screenshot;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.MinecraftServer;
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
import net.neoforged.api.distmarker.Dist;
import net.neoforged.fml.common.Mod;
import net.neoforged.neoforge.capabilities.Capabilities;
import net.neoforged.neoforge.client.event.RenderFrameEvent;
import net.neoforged.neoforge.client.event.ScreenEvent;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.common.extensions.ILevelExtension;
import net.neoforged.neoforge.fluids.FluidStack;
import net.neoforged.neoforge.fluids.capability.IFluidHandler;

@Mod(value = "illustrated_world_probe", dist = Dist.CLIENT)
public final class WorldProbe {
    private final Path output = Path.of("world-probe");
    private final String world = "Illustrated-" + UUID.randomUUID();
    private final List<String> evidence = new ArrayList<>();
    private final List<List<String>> pages = new ArrayList<>();
    private final int captures = Integer.getInteger("illustrated.samples", 1);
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
        return new BlockPos(3 + slot * 3, 80 + page * 5, 7);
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
                String[] request = ids.get(slot).split("@");
                String id = request[0];
                var state = sample(id);
                if (state.is(Blocks.AIR)) continue;
                boolean wall = id.contains("glass") || id.contains("_planks_") || id.startsWith("chisel:")
                    || id.equals("twilightforest:blue_force_field")
                    || id.matches("chipped:(bordered|brick_bordered)_.*");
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
            player.connection.teleport(8.5, position(0).getY() + 2.0, 12.1, 180.0f, 29.0f);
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
                || client.screen != null || client.getOverlay() != null) return;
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
        if (frames++ == 0) readyAt = System.nanoTime();
        long elapsed = System.nanoTime() - readyAt;
        if (frames < 8 || elapsed < 1_000_000_000L + 350_000_000L * captureIndex) return;
        try {
            save(client);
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

    private void save(Minecraft client) throws IOException {
        String suffix = captureIndex == 0 ? "" : "-" + captureIndex;
        String filename = "scene-" + page + suffix + ".png";
        try (NativeImage image = Screenshot.takeScreenshot(client.getMainRenderTarget())) {
            image.writeToFile(output.resolve(filename));
        }
        var ids = pages.get(page);
        for (int slot = 0; slot < ids.size(); slot++) {
            var pos = position(slot);
            var state = client.level.getBlockState(pos);
            var entity = client.level.getBlockEntity(pos);
            var fluid = state.getFluidState().getType();
            if (ids.get(slot).contains("@")) {
                var handler = tank((ILevelExtension) client.level, pos);
                if (handler != null && handler.getTanks() > 0) fluid = handler.getFluidInTank(0).getFluid();
            }
            evidence.add(String.join("\t", filename, Integer.toString(slot), ids.get(slot),
                BuiltInRegistries.BLOCK.getKey(state.getBlock()).toString(),
                entity == null ? "-" : BuiltInRegistries.BLOCK_ENTITY_TYPE.getKey(entity.getType()).toString(),
                BuiltInRegistries.FLUID.getKey(fluid).toString(), state.toString()));
        }
        Files.write(output.resolve("index.tsv"), evidence);
        System.out.println("World capture " + filename + " " + ids);
    }
}
