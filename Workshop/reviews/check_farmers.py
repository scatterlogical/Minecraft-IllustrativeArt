"""Check Farmer's Delight food models, growth, UV windows, repeats and powered stove frames."""
import argparse
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import mask, require
from kitchen_models import Kitchen


def verify(kitchen):
    size = kitchen.size
    kitchen.verify(205)
    for face, count in [('front', 6), ('top', 4)]:
        tile = kitchen.read('stove_' + face + '_on')
        off = kitchen.read('stove_' + face)
        frames = [tile.crop((0, size * i, size, size * (i + 1))) for i in range(count)]
        require(len(set(frame.tobytes() for frame in frames)) == count, 'Repeated fire phase')
        for frame in frames:
            delta = ImageChops.difference(off.convert('RGB'), frame.convert('RGB')).getbbox()
            x, y, r, b = [n * 128 / size for n in delta]
            zone = (28, 44, 100, 116) if face == 'front' else (12, 12, 116, 116)
            require(x >= zone[0] and y >= zone[1] and r <= zone[2] and b <= zone[3], face + ' fire escaped')
        kitchen.board('farmers-stove-' + face, [off, *frames], count + 1)

    # All crops sit on the floor of their block. The model uses a second sprite above the lower rice.
    roots = ['brown_mushroom_colony', 'red_mushroom_colony', 'rice_panicles', 'rice', 'onions', 'budding_tomatoes',
             'cabbages', 'tomatoes', 'tomatoes_on_rope', 'tomatoes_old']
    for crop in roots:
        heights = []
        for stage in range(8 if crop == 'cabbages' else 4):
            key = f'{crop}_stage{stage}'
            shape = mask(kitchen.read(key))
            original = mask(kitchen.read(key, True))
            require(shape.getbbox()[3] == size, key + ' detached')
            area = shape.histogram()[255] / original.histogram()[255]
            require(0.48 < area < 1.75, key + ' coverage')
            heights.append(size - shape.getbbox()[1])
        require(heights == sorted(heights), crop + ' reverses growth')

    def stack(names):
        img = Image.new('RGBA', (size, size * len(names)))
        for i, name in enumerate(names):
            img.alpha_composite(kitchen.read(name), (0, size * i))
        return img

    rice = [stack([f'rice_panicles_stage{i}', 'rice_supporting']) for i in range(4)]
    rice.append(stack(['wild_rice_top', 'wild_rice_bottom']))
    for pair in rice:
        shape = mask(pair)
        contacts = sum(bool(shape.getpixel((x, size - 1)) and shape.getpixel((x, size))) for x in range(size))
        require(contacts >= size // 8, 'Disconnected panicles')
    kitchen.board('farmers-stacks', [*rice, stack(['tatami_odd', 'tatami_even'])], 6)

    def repeats(key):
        tile = kitchen.read(key)
        image = Image.new('RGBA', (size * 2, size * 2))
        for x in (0, size):
            for y in (0, size):
                image.alpha_composite(tile, (x, y))
        return image

    tiles = ['rich_soil', 'rich_soil_farmland', 'rich_soil_farmland_moist', 'canvas_rug',
             'organic_compost_stage0', 'organic_compost_stage1', 'organic_compost_stage2', 'organic_compost_stage3',
             'rope', 'safety_net', 'rice_bale_top', 'straw_bale_end']
    kitchen.board('farmers-fields', [repeats(key) for key in tiles], 4)

    def compare(name, models):
        pictures = []
        for key in models:
            for stock in (True, False):
                pictures.append(kitchen.project(key, stock, 153 if '_slice' in key else -27))
        kitchen.board('farmers-' + name, pictures, 8)
        print(size, len(models), name, 'model comparisons')

    pies = [pie + suffix for pie in ['apple_pie', 'pumpkin_pie', 'chocolate_pie', 'sweet_berry_cheesecake']
            for suffix in ['', '_slice1', '_slice2', '_slice3']]
    compare('pies', pies)
    dishes = [key for key in kitchen.models if '_block_stage' in key or '_block_leftovers' in key]
    require(len(dishes) == 33, 'Unexpected feast states')
    compare('dishes', dishes)
    compare('tools', ['cooking_pot', 'cooking_pot_handle', 'cooking_pot_tray', 'cutting_board',
                      'skillet', 'skillet_tray', 'wooden_basket', 'bamboo_basket',
                      'rope_fence_gate', 'rope_fence_gate_wall', 'rope_fence_gate_open', 'rope_fence_gate_wall_open',
                      'tomatoes_on_rope_stage3', 'tomatoes_old_stage3', 'cabbages_stage7', 'canvas_rug'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.mods / 'FarmersDelight-1.21.1-1.3.4.jar') as archive:
        for resolution in (128, 64):
            verify(Kitchen('farmersdelight', archive, resolution, args.render, args.proof))
