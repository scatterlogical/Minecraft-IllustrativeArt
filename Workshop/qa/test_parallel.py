from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from threading import Barrier
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from checkpoints import Checkpoints
from build_parallel import schedule, workers


class ConcurrentBatches(unittest.TestCase):
    def test_checkpoint_and_resume(self):
        with TemporaryDirectory() as folder, patch('checkpoints.fingerprint', return_value='test'):
            root = Path(folder)
            rendezvous = Barrier(2, timeout=10)

            def task(name):
                def generate():
                    out = cache.stage / 'release/64x' / f'Illustrated-{name}-64x.zip'
                    out.parent.mkdir(exist_ok=True, parents=True)
                    out.write_bytes(name.encode())
                    rendezvous.wait()

                cache.run(name, [name], [64], generate)

            cache = Checkpoints(root, root)
            schedule([('one', lambda: task('one')), ('two', lambda: task('two'))], 2)
            stage = root / 'retry'
            stage.mkdir()
            cache = Checkpoints(root, stage)
            cache.fresh = False
            for name in ('one', 'two'):
                cache.run(name, [name], [64], lambda: self.fail('rerendered'))
                self.assertEqual((stage / 'release/64x' / f'Illustrated-{name}-64x.zip').read_bytes(), name.encode())

    def test_limit(self):
        with patch.dict('os.environ', ILLUSTRATED_JOBS='1'):
            self.assertEqual(workers()[0], 1)
        with patch.dict('os.environ', ILLUSTRATED_JOBS='9'):
            self.assertRaises(ValueError, workers)

    def test_failure(self):
        with self.assertRaisesRegex(RuntimeError, 'first failed'):
            schedule([('first', lambda: 1 / 0), ('second', lambda: self.fail('started after failure'))], 1)


if __name__ == '__main__':
    unittest.main()
