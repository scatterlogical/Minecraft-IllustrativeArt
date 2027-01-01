"""Check Automation fronts against the seven stock machines with the Agriculture casing."""
import argparse
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import ImageChops

from check_mystical import JAR, Mystical, chunk
from check_pilot import load, require

NS = 'mysticalautomation'
DEVICES = ('infusion_altarnator', 'awakening_altarnator', 'enchanternator', 'crafter', 'farmer',
           'infuser', 'fertilizer')


def change(a, b):
    return ImageChops.difference(a.convert('RGB'), b.convert('RGB')).getbbox()


class Automation(Mystical):
    def read(self, name, stock=False):
        if name == 'mysticalagriculture:block/machine_side':
            return self.case[stock]
        return super().read(name, stock)

    def paired(self, original, exported):
        side = 'assets/mysticalagriculture/textures/block/machine_side.png'
        self.case = {True: load(BytesIO(original.read(side))), False: load(BytesIO(exported.read(side)))}
        require(self.case[False].size == (self.size,) * 2, 'Casing scale')
        views = []
        for name in DEVICES:
            for stock in [True, False]:
                for suffix in ['', '_on']:
                    views.append(self.project(name + suffix, stock, yaw=-30, elevation=22))
        self.board('joined-' + NS, views, 4)
        # The original fertilizer animation affects just the lower vanes.
        for stock in [True, False]:
            sheet = self.sheet('fertilizer_front_on', stock)
            width = sheet.width
            first, last = [chunk(sheet, 0, v, width) for v in [0, 1]]
            bounds = change(first, last)
            if stock:
                permitted = tuple(v * self.size // width for v in bounds)
            else:
                x, y, a, b = bounds
                left, top, right, bottom = permitted
                require(left <= x < a <= right and top <= y < b <= bottom, 'Vaned drive moved outside its aperture')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('render', type=Path, help='Output root containing both Mystical packs')
    cli.add_argument('mods', type=Path)
    cli.add_argument('--proof', type=Path)
    args = cli.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.mods / 'MysticalAutomation-1.21.1-1.0.8.jar') as jar, ZipFile(args.mods / JAR) as original:
        for size in [128, 64]:
            run = Automation(NS, jar, size, args.render / NS, args.proof, None)
            run.inventory(14)
            run.devices(DEVICES)
            filename = f'Illustrated-mysticalagriculture-{size}x.zip'
            with ZipFile(args.render / 'mysticalagriculture' / 'dist' / filename) as release:
                run.paired(original, release)
            print(NS, size, 'verified 56 facing and running combinations and fertilizer cycle')
