package illustrated.world;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import net.minecraft.client.Minecraft;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.Rotations;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.Mob;
import net.minecraft.world.entity.decoration.ArmorStand;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.block.state.properties.BlockStateProperties;
import net.minecraft.world.level.block.state.properties.DoubleBlockHalf;

// Extra pages use the same camera and rendering path as the registered block samples.
final class Exercises {
    private static final EquipmentSlot[] SLOTS = {
        EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS, EquipmentSlot.FEET,
        EquipmentSlot.MAINHAND, EquipmentSlot.OFFHAND
    };
    private final Map<BlockPos, Integer> actors = new HashMap<>();
    private final Map<BlockPos, BlockState> expected = new HashMap<>();

    private void equip(ArmorStand stand, String items, boolean turn) {
        stand.setShowArms(true);
        stand.setRightArmPose(new Rotations(turn ? -50 : -20, 0, 12));
        stand.setLeftArmPose(new Rotations(-10, 0, -12));
        String[] ids = items.split(",");
        if (ids.length > SLOTS.length) throw new IllegalArgumentException(items);
        for (int index = 0; index < ids.length; index++) {
            if (ids[index].equals("-")) continue;
            var item = BuiltInRegistries.ITEM.getOptional(ResourceLocation.parse(ids[index])).orElseThrow();
            stand.setItemSlot(SLOTS[index], item.getDefaultInstance());
        }
    }

    void place(ServerLevel level, BlockPos origin, String sample) {
        String[] parts = sample.split("=", 2);
        String type = parts[0];
        String value = parts[1];
        if (type.equals("entity") || type.equals("front") || type.equals("back")) {
            boolean turn = type.equals("back");
            Entity subject;
            if (type.equals("entity")) {
                var kind = BuiltInRegistries.ENTITY_TYPE.getOptional(ResourceLocation.parse(value)).orElseThrow();
                subject = kind.create(level);
                if (!(subject instanceof Mob mob)) throw new IllegalArgumentException("Expected a mob " + sample);
                mob.setPersistenceRequired();
                mob.setNoAi(true);
            } else {
                var stand = new ArmorStand(level, origin.getX(), origin.getY(), origin.getZ());
                equip(stand, value, turn);
                subject = stand;
            }
            float yaw = turn ? 160.0f : Math.round((origin.getX() - 8) * 7.0f);
            subject.moveTo(origin.getX() + 0.5, origin.getY(), origin.getZ() + 0.5, yaw, 0.0f);
            subject.setYHeadRot(yaw);
            subject.setYBodyRot(yaw);
            subject.setNoGravity(true);
            subject.setInvulnerable(true);
            if (!level.addFreshEntity(subject)) throw new IllegalStateException("Cannot spawn " + sample);
            actors.put(origin, subject.getId());
            return;
        }

        var block = BuiltInRegistries.BLOCK.getOptional(ResourceLocation.parse(value)).orElseThrow();
        var state = block.defaultBlockState();
        if (state.is(Blocks.AIR)) throw new IllegalArgumentException(sample);
        if (state.hasProperty(BlockStateProperties.HORIZONTAL_FACING)) {
            state = state.setValue(BlockStateProperties.HORIZONTAL_FACING, Direction.SOUTH);
        }
        if (type.equals("open") || type.equals("closed")) {
            state = state.setValue(BlockStateProperties.OPEN, type.equals("open"));
            if (state.hasProperty(BlockStateProperties.DOUBLE_BLOCK_HALF)) {
                var upper = state.setValue(BlockStateProperties.DOUBLE_BLOCK_HALF, DoubleBlockHalf.UPPER);
                put(level, origin.above(), upper);
            }
        }
        if (type.equals("lit") || type.equals("unlit")) {
            state = state.setValue(BlockStateProperties.LIT, type.equals("lit"));
        }
        int width = switch (type) {
            case "single", "open", "closed", "lit", "unlit" -> 1;
            case "corner" -> 2;
            case "grid", "notch" -> 3;
            default -> throw new IllegalArgumentException(type);
        };
        for (int x = 0; x < width; x++) {
            for (int y = 0; y < width; y++) {
                if (type.equals("corner") && x == 1 && y == 1) continue;
                if (type.equals("notch") && x == 1 && y >= 1) continue;
                put(level, origin.offset(x, y, 0), state);
            }
        }
    }

    private void put(ServerLevel level, BlockPos location, BlockState state) {
        level.setBlock(location, state, 18);
        expected.put(location, state);
    }

    String verify(Minecraft client, BlockPos origin, String sample, List<BlockPos> neighbours) {
        String[] parts = sample.split("=", 2);
        if (actors.containsKey(origin)) {
            var subject = client.level.getEntity(actors.get(origin));
            if (subject == null || !subject.isAlive()) throw new IllegalStateException("Actor missing " + sample);
            String id = BuiltInRegistries.ENTITY_TYPE.getKey(subject.getType()).toString();
            if (parts[0].equals("entity")) {
                if (!id.equals(parts[1])) throw new IllegalStateException("Entity mismatch " + sample);
                return id;
            }
            var stand = (ArmorStand) subject;
            var equipment = new ArrayList<String>();
            String[] items = parts[1].split(",");
            for (int i = 0; i < items.length; i++) {
                var stack = stand.getItemBySlot(SLOTS[i]);
                String item = stack.isEmpty() ? "-" : BuiltInRegistries.ITEM.getKey(stack.getItem()).toString();
                if (!item.equals(items[i])) throw new IllegalStateException("Equipment mismatch " + sample);
                equipment.add(item);
            }
            return id + " " + String.join(",", equipment);
        }
        for (int y = 0; y < 3; y++) {
            for (int x = 0; x < 3; x++) {
                var location = origin.offset(x, y, 0);
                var target = expected.get(location);
                if (target == null) continue;
                if (client.level.getBlockState(location) != target) {
                    throw new IllegalStateException("Block state mismatch " + sample + " at " + location);
                }
                neighbours.add(location);
            }
        }
        if (neighbours.isEmpty()) throw new IllegalStateException("Empty sample " + sample);
        return neighbours.size() + " " + expected.get(origin);
    }
}
