"""Check EvilCraft 1.2.99 ZIPs and project the devices and active parent models."""
import argparse
from copy import deepcopy
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageOps

from check_pilot import mask, require
from placed_models import Placed, reference, single_chest, uvbox


JAR = 'evilcraft-1.21.1-neoforge-1.2.99.jar'
SHA = '85e81fb08f3cf77fafa788a2e5f041cd41a1dd710ce4bc49cb6dc7974f258ab0'
CHEST = ['model/blood_chest', 'model/colossal_blood_chest']
EXTRA = CHEST + ['entity/blook', 'entity/beam', 'model/portal_bases']


class Evil(Placed):
    def inspect(self, vanilla):
        self.inventory(81, EXTRA)
        require(len(self.timelines) == 10, 'Unexpected playback count')
        for key in ['blood', 'poison']:
            for phase in ['_flow', '_still']:
                name = 'block/'+key+phase
                sheet = self.sprites[name][1]
                lo, hi = sheet.getchannel('A').getextrema()
                require(lo >= 242 and hi <= 246, 'Changed opacity on ' + name)
        require(set(self.changes) == {'gem_stone_torch', 'gem_stone_torch_wall'}, 'Unexpected model override')
        for key in self.changes:
            self.models[key+'_original'] = deepcopy(self.models[key])
        self.prepare(vanilla)
        self.check_regions()
        self.containers()
        self.apparatus()
        self.renders()
        self.repeats()

    def containers(self):
        atlas = json.loads(self.archive.read('assets/minecraft/atlases/chests.json'))
        registered = {item['resource'].removeprefix('evilcraft:') for item in atlas['sources']}
        require(registered == set(CHEST+['entity/blook']), 'Chest atlas changed')
        portals = self.sprites['model/portal_bases'][1]
        frames = []
        for i in range(4):
            tile = portals.crop((i*self.size, 0, (i+1)*self.size, self.size))
            require(tile.getbbox(), 'Blank portal ' + str(i))
            frames.append(tile)
        require(portals.getbbox()[2] <= 4*self.size and portals.getbbox()[3] <= self.size, 'Portal spill')
        require(len(set(i.tobytes() for i in frames)) == 4, 'Duplicate portal')
        for key in CHEST:
            a, b = self.sprites[key]
            require(mask(a).resize(b.size, 0).tobytes() == mask(b).tobytes(), 'Chest UV ' + key)
            pictures = [single_chest(sprite, self.size*(a.width//64), f) for sprite in (a, b) for f in (0, 0.25, 1)]
            self.board(key.split('/')[-1], pictures, 3)

    def apparatus(self):
        self.pairs('fixtures', ('purifier', 'environmental_accumulator', 'sanguinary_pedestal_0',
                                'sanguinary_pedestal_1', 'dark_tank'))
        for key in self.changes:
            for part, side, face, name in self.faces(key):
                require(name == 'gem_stone_torch', 'Incorrect torch map')
                area = tuple(round(s*self.size/16) for s in uvbox(part, side, face))
                require(mask(self.read(name).crop(area)).getextrema() == (255, 255), 'Torch UV hole')
        angles = (-25, 151)
        torches = [self.project(key + ('_original' if stock else ''), stock, yaw, 24)
                   for key in sorted(self.changes) for stock in (True, False) for yaw in angles]
        self.board('torches', torches, 4)
        self.pairs('machines', ['blood_infuser_off', 'blood_infuser_on', 'spirit_reanimator_off',
                                'spirit_reanimator_on', 'sanguinary_environmental_accumulator_off',
                                'sanguinary_environmental_accumulator_on', 'lightning_bomb'])
        self.pairs('arcana', ['spirit_furnace_off', 'spirit_furnace_on', 'eternal_water', 'dark_blood_brick_on'])
        for name in ['blood_infuser', 'spirit_reanimator']:
            variants = self.states[name]['variants']
            require(len(variants) == 8, name + ' state count')
            for state, setting in variants.items():
                suffix = 'on' if 'on=true' in state else 'off'
                require(setting['model'] == self.slot + name + '_' + suffix, state)
                slots, _ = self.resolve(name + '_' + suffix)
                require(slots['north'] == self.slot + name + '_north_' + suffix, 'Wrong facing')
        images = []
        for time in range(4):
            self.tick = time
            for key in ['spirit_furnace_on', 'eternal_water', 'dark_blood_brick_on']:
                images.extend([self.project(key, original, -25, 29) for original in [True, False]])
        self.tick = 0
        self.board('cycle', images, 6)
        for asset in ['gem', 'box_of_eternal_closure', 'entangled_chalice']:
            require(self.read(asset).getbbox(), asset)
        for stage in ('box_lid', 'box_lid_rotated'):
            pieces = deepcopy(self.models['box'])
            pieces['elements'].extend(self.models[stage]['elements'])
            self.models['closure_' + stage] = pieces
        self.pairs('closure', ['closure_box_lid', 'closure_box_lid_rotated'])

    def renders(self):
        # Fluid surfaces follow the dynamic renderer. Static tank drawing uses a slightly different fill ratio.
        clips = []
        for fluid in ['blood_still', 'poison_flow']:
            for original in [True, False]:
                for volume in (0.25, 0.5, 1):
                    sprite = self.read(fluid, original)
                    layer = self.read('dark_tank_side', original).resize((self.size,)*2, 0)
                    img = Image.new('RGBA', layer.size)
                    edge = round(self.size*0.135)
                    height = 0.99*volume
                    y = round(self.size*(1-height))
                    box = (0, 0, sprite.width, round(height*sprite.height))
                    fill = sprite.crop(box).resize((self.size-2*edge, round(self.size*0.99)-y), 0)
                    img.alpha_composite(fill, (edge, y))
                    img.alpha_composite(layer)
                    clips.append(img)
        self.board('levels', clips, 3)
        view = []
        for original in (True, False):
            for color in ['#77aeed', '#df4646']:
                for amount in (0.25, 0.95):
                    shape = deepcopy(self.models['chalice']['elements'])
                    for part in shape:
                        for face in part['faces'].values():
                            face['texture'] = '#cup'
                    surface = 13 + 3 * amount
                    shape.append({'from': [3, surface, 3], 'to': [13, surface, 13],
                                  'faces': {'up': {'uv': [0, 0, 16, 16], 'texture': '#fill'}}})
                    gems = deepcopy(self.models['gems']['elements'])
                    for part in gems:
                        for face in part['faces'].values():
                            face['texture'] = '#jewels'
                    self.sprites['block/tinted'] = tuple(ImageOps.colorize(pic.convert('L'), 'black', color)
                                                         .convert('RGBA') for pic in self.sprites['block/gem'])
                    self.models['cup'] = {'elements': shape + gems, 'textures': {
                        'cup': self.slot+'entangled_chalice', 'fill': self.slot+'blood_still',
                        'jewels': self.slot+'tinted'}}
                    self.resolve.cache_clear()
                    view.append(self.project('cup', original, 18, 22))
        self.board('chalice', view, 4)

    def repeats(self):
        walls = []
        for key in ['undead_planks', 'undead_log', 'undead_log_stripped', 'undead_leaves', 'dark_brick',
                    'dark_blood_brick_on', 'dark_block', 'dark_power_gem_block', 'bloody_cobblestone',
                    'blood_waxed_coal_block', 'eternal_water_block', 'obscured_glass']:
            tile = self.read(key)
            wall = Image.new('RGBA', (2*self.size,)*2)
            for i in range(4):
                wall.paste(tile, (i%2*self.size, i//2*self.size))
            walls.append(wall)
        self.board('courses', walls, 4)
        self.board('door', [self.read('large_door_'+v) for v in ('upper', 'middle', 'lower')], 1)
        self.board('stains', [self.read('blood_stain_'+str(k)).rotate(a)
                              for k in range(3) for a in range(0, 360, 90)], 4)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('render', type=Path)
    cli.add_argument('mods', type=Path)
    cli.add_argument('vanilla', type=Path)
    cli.add_argument('--proof', type=Path)
    args = cli.parse_args()
    with reference(args.mods, JAR, SHA) as jar, ZipFile(args.vanilla) as parent:
        for size in (128, 64):
            Evil('evilcraft', jar, size, args.render, args.proof).inspect(parent)
