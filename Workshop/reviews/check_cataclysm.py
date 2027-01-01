"""Check Cataclysm 3.33 against the source jar, its Java renderer layouts and both ZIPs."""
import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from copy import copy
from math import atan2, pi, tau, hypot
from zipfile import ZipFile

from PIL import Image, ImageChops
import numpy as np

from check_pilot import load, mask, require
from kitchen_models import Kitchen
from monument_models import project, read_models


JAR = "L_Ender's Cataclysm 1.21.1-3.33.jar"
DIGEST = '371956d0c2e3b56729ee93b955e936875d210e372fe734cdb74326d89ef79875'
FIRE = 'altar_of_fire/'
ANVIL = 'mechanical_fusion_anvil'
TOMB = 'cursed_tombstone_off'
EGG = 'abyssal_egg'


class Review(Kitchen):
    def __init__(self, source, size, render, proof):
        super().__init__('cataclysm', source, size, render, proof)
        self.root = self.prefix + 'textures/block/'
        with ZipFile(render / 'dist' / f'Illustrated-cataclysm-{size}x.zip') as export:
            self.files = {key: export.read(key) for key in export.namelist() if key.startswith(self.root)}
        self.sheets = {}
        self.states = {key.split('/')[-1][:-5]: json.loads(source.read(key)) for key in source.namelist()
                       if key.startswith(self.prefix + 'blockstates/') and key.endswith('.json')}

    def read(self, name, stock=False):
        return self.sheets[name][0 if stock else 1]

    def inventory(self):
        expected = {p for p in self.archive.namelist() if p.startswith(self.root) and not p.endswith('/')}
        require(self.files.keys() == expected, 'ZIP is missing a block or includes an unexpected file')
        for path, data in self.files.items():
            name = path[len(self.root):-4]
            if path.endswith('.mcmeta'):
                require(json.loads(data) == json.loads(self.archive.read(path)), path)
                continue
            require(data == (self.render / 'png' / str(self.size) / path).read_bytes(), name + ' export')
            a, b = load(BytesIO(self.archive.read(path))), load(BytesIO(data))
            width = self.size * (a.width // 16 if name != 'obsidian_bricks' else 1)
            require(b.size == (width, width), 'Scale ' + name)
            if a.getchannel('A').getextrema() == (255, 255):
                require(b.getchannel('A').getextrema() == (255, 255), name + ' lost opacity')
            self.sheets[name] = a, b
        require(len(self.sheets) == 142, 'Expected 142 sprites')
        unresolved = set()
        count = 0
        for key, state in self.states.items():
            models = list(state.get('variants', {}).values()) + [r['apply'] for r in state.get('multipart', [])]
            for ref in models:
                for instance in ref if isinstance(ref, list) else [ref]:
                    model = instance['model'].removeprefix(self.slot)
                    if model not in self.models:
                        unresolved.add(model)
                    else:
                        count += 1
                        slots, parts = self.resolve(model)
                        for texture in slots.values():
                            if texture.startswith(self.slot):
                                require(texture[len(self.slot):] in self.sheets, model + ' ' + texture)
        require(unresolved == {'sandstone_spear_trap', 'spear_block'}, 'Unexpected model scope')
        print(self.size, len(self.states), 'states,', count, 'model references,', len(self.models), 'block models')

    def mapped(self, models):
        totals = [0, 0, 0]
        for key, model in models.items():
            for name in [key] + (['cursed_tombstone_on'] if key == TOMB else
                                 [key + '_layer'] if key in [ANVIL, EGG] else []):
                a, b = self.sheets[name]
                require(a.size == model.extent, name + ' atlas extent')
                scale = self.size // 16
                for box, _ in model.faces():
                    low, high = mask(a.crop(box)).getextrema()
                    coords = tuple(x*scale for x in box)
                    x, y = mask(b.crop(coords)).getextrema()
                    require(y == high, f'{name} lost or filled a face at {box}')
                    require(x == low, f'{name} changed cutout class at {box}')
                    totals[0 if low else 1 if high else 2] += 1
            if not self.proof:
                continue
            paired = []
            for yaw in ([0] if key == 'door_of_seal' else [24, 206]):
                for stock in [True, False]:
                    pic = self.read(key, stock)
                    if key == ANVIL:
                        pic = Image.alpha_composite(pic, self.read(key + '_layer', stock))
                    if key == FIRE + 'altar_of_fire':
                        pic = Image.alpha_composite(pic, self.read(FIRE + 'altarfire_0', stock))
                    if key == 'door_of_seal':
                        paired.append(project(model, pic, self.size, yaw=yaw, pitch=0))
                    elif key == EGG:
                        shell = self.read(key + '_layer', stock)
                        paired.append(project(model, pic, self.size, yaw=yaw, pitch=19, ghost=shell))
                    else:
                        paired.append(project(model, pic, self.size, yaw=yaw, pitch=19))
                    if key == TOMB:
                        paired.append(project(model, self.read('cursed_tombstone_on', stock), self.size,
                                              yaw=yaw, pitch=19))
            self.board(key.split('/')[-1], paired, 2)
        print(self.size, 'opaque, partial and blank projected UV checks', totals)

    def assembly(self, models):
        anvil = models[ANVIL]
        x, y, _ = anvil.offset['gear']
        clockwise = np.arange(960)*tau/960
        texture = np.array(self.read(ANVIL))[:, :, 3]
        scale = self.size // 16
        for name in ('sub_gear', 'sub_gear2'):
            u, v, _ = anvil.offset[name]
            distance = hypot(u-x, v-y)
            # Read the phase from the silhouette along each pitch circle. The large face uses the flipped UV.
            phases = []
            for cx, cy, count in [(15, 46, 24), (69, 9, 12)]:
                radius = distance*count/36
                rows = (scale*(cy-radius*np.cos(clockwise))).astype(int)
                cols = (scale*(cx+radius*np.sin(clockwise))).astype(int)
                alpha = texture[rows, cols]/255
                spectrum = np.fft.rfft(alpha)
                require(np.argmax(abs(spectrum[1:]))+1 == count, 'Incorrect tooth count')
                require(abs(spectrum[count]) > 210, 'Indistinct teeth')
                phases.append(-np.angle(spectrum[count])/tau)
            theta = atan2(u-x, y-v)
            error = []
            for elapsed in np.linspace(0, tau/0.1, 361):
                gear = 24*(theta-anvil.rotation['gear'][2]+0.1*elapsed)/tau - phases[0]
                pinion = 12*(theta+pi-0.2*elapsed)/tau - phases[1]
                error.append(abs((gear+pinion)%1-0.5))
            require(max(error) < 0.04, 'Anvil pinion phase ' + name)
            print(self.size, name, '24 and 12 teeth, maximum pitch offset', round(max(error), 5))
        if self.proof:
            layers = Image.alpha_composite(self.read(ANVIL), self.read(ANVIL + '_layer'))
            wheels = copy(anvil)
            wheels.boxes = [b for b in anvil.boxes if 'gear' in b.name and b.bounds[5] == 0]
            gear_train = []
            for t in (0, 0.65, 1.3, 1.95):
                gear_train.append(project(wheels, layers, self.size, 0, 0, t))
                gear_train.append(project(anvil, layers, self.size, 0, 0, t))
            self.board('drive', gear_train, 2)
            embryo = copy(models[EGG])
            embryo.boxes = [b for b in embryo.boxes if b.name == 'fetus']
            phases = []
            for stock in (True, False):
                shell = self.read(EGG + '_layer', stock)
                inner = self.read(EGG, stock)
                for t in (0, 64, 157, 235, 314):
                    phases.append(project(embryo, inner, self.size, 0, 0, t))
                for t in (0, 64, 157, 235, 314):
                    phases.append(project(models[EGG], inner, self.size, 0, 0, t, ghost=shell))
            self.board('embryo', phases, 5)
            # EMP_Model passes these two displacements to Lionfish's progressPositionPrev at full travel.
            # Interpolate the offsets for a clearance preview. Lionfish is not in the pinned mod subset.
            press = copy(models['emp'])
            frames = []
            for stock in (True, False):
                for amount in (0, 0.5, 1):
                    press.offset = models['emp'].offset.copy()
                    for part, movement in [('inner', 5), ('up', 5.5)]:
                        x, y, z = press.offset[part]
                        press.offset[part] = x, y+amount*movement, z
                    frames.append(project(press, self.read('emp', stock), self.size, 20, 12))
            self.board('press', frames, 3)

    def flames(self):
        boards = []
        d = self.size // 16
        for i in range(8):
            frame = self.read(FIRE + 'altar_fire_' + str(i))
            overlay = self.read(FIRE + 'altarfire_' + str(i))
            for x, y in [(65, 30), (49, 67)]:
                area = (x*d, y*d, (x+16)*d, (y+16)*d)
                target = overlay.crop(area)
                require(ImageChops.difference(mask(frame), mask(target)).getbbox() is None, 'Fire mask ' + str(i))
            boards.append(frame)
        for previous, current in zip(boards[:7], boards[1:7]+boards[:1]):
            require(mask(previous).tobytes() != mask(current).tobytes(), 'Frozen flame')
        self.board('flames', boards, 4)

    def panels(self):
        for motif, n in [('cindaria', 2), ('clawdian', 2), ('hippocamtus', 2), ('scylla', 3)]:
            images = []
            for stock in [True, False]:
                image = Image.new('RGBA', (n*self.size,)*2)
                for i in range(n*n):
                    name = f'curved_azure_seastone_{motif}_{i+1}'
                    states = self.states[name]['variants']
                    require(len(states) == 12 and all(q['model'] == self.slot + name for q in states.values()), name)
                    slots, parts = self.resolve(name)
                    require(parts[0]['faces']['up'] == {'uv': [0, 0, 16, 16], 'texture': '#top'}, name)
                    panel = self.read(slots['top'].removeprefix(self.slot), stock)
                    # Floor, north in acropolis_2. Rows ascend from the lowest row toward negative Z.
                    image.paste(panel.resize((self.size,)*2, 0), (i%n*self.size, (n-1-i//n)*self.size))
                images.append(image)
            self.board(motif, images, 2)

    def ice(self):
        columns = []
        for stock in [True, False]:
            for form in ['tip', 'tip_merge']:
                column = Image.new('RGBA', (self.size, self.size*10))
                for direction in ['down', 'up']:
                    for i, stage in enumerate(['base', 'middle', 'middle', 'frustum', form]):
                        sprite = self.read(f'pointed_icicle_{direction}_{stage}', stock)
                        row = i if direction == 'down' else 9-i
                        column.paste(sprite.resize((self.size,)*2, 0), (0, row*self.size))
                alpha = mask(column)
                for i in range(1, 10):
                    above, below = [alpha.crop((0, y, self.size, y+1)).getbbox() for y in [i*self.size-1, i*self.size]]
                    require(above == below, f'Icicle join {i} {above} {below}')
                columns.append(column)
        self.board('ice', columns, 4)

    def fortress(self):
        walls = []
        for key in ('azure_seastone', 'azure_seastone_bricks', 'polished_azure_seastone', 'chorus_planks',
                    'chorus_stem', 'obsidian_bricks', 'frosted_stone_bricks', 'void_infused_end_stone_bricks',
                    'stone_tiles', 'purpur_tiles', 'void_purpur_tiles', 'melting_netherrack_3'):
            wall = Image.new('RGBA', (2*self.size,)*2)
            for i in range(4):
                wall.paste(self.read(key), (i%2*self.size, i//2*self.size))
            walls.append(wall)
        self.board('fortress', walls, 4)
        traps = []
        for state in ['off', 'on']:
            name = 'sandstone_poison_dart_trap_' + state
            for stock in [True, False]:
                for yaw in [-35, 35]:
                    traps.append(self.project(name, stock, yaw, 20))
            for face in ['left', 'right']:
                lip = self.read(name + '_' + face)
                front = self.read('sandstone_poison_dart_trap_front_' + state)
                a, b = (0, self.size-1) if face == 'left' else (self.size-1, 0)
                for y in range(self.size//2, 3*self.size//4):
                    if state == 'on' or (77 <= y*128/self.size and (y+1)*128/self.size <= 83):
                        require(lip.getpixel((b, y)) == front.getpixel((a, y)), name + ' broken mouth')
        self.board('darts', traps, 4)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('render', type=Path)
    cli.add_argument('mods', type=Path)
    cli.add_argument('cfr', type=Path)
    cli.add_argument('--proof', type=Path)
    args = cli.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    path = args.mods / JAR
    require(sha256(path.read_bytes()).hexdigest() == DIGEST, 'Unexpected Cataclysm release')
    with ZipFile(path) as jar:
        geometry = read_models(jar, args.cfr)
        for resolution in [128, 64]:
            run = Review(jar, resolution, args.render, args.proof)
            run.inventory()
            run.mapped(geometry)
            run.assembly(geometry)
            run.flames()
            run.panels()
            run.ice()
            run.fortress()
