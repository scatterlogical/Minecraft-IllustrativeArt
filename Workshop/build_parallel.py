"""Bound simultaneous batches and stop scheduling after a failure."""
from concurrent.futures import FIRST_COMPLETED, ThreadPoolExecutor, wait
import os
import sys
from time import monotonic


def available_memory():
    if sys.platform == 'win32':
        import ctypes
        values = (ctypes.c_ulonglong * 8)()
        values[0] = ctypes.sizeof(values)
        if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(values)):
            return values[2]
    elif sys.platform == 'linux':
        with open('/proc/meminfo') as stream:
            for line in stream:
                if line.startswith('MemAvailable:'):
                    return int(line.split()[1]) * 1024
    return 0


def workers():
    override = int(os.getenv('ILLUSTRATED_JOBS', '0'))
    if not 0 <= override <= 8:
        raise ValueError('ILLUSTRATED_JOBS must be 0 (auto) or 1 to 8')
    cores = getattr(os, 'process_cpu_count', os.cpu_count)() or 1
    count = override or (2 if cores >= 6 and available_memory() >= 4 * 1024 ** 3 else 1)
    return count, max(1, min(6, cores // count))


def schedule(tasks, limit):
    def timed(label, action):
        start = monotonic()
        try:
            action()
        except Exception as error:
            raise RuntimeError(f'{label} failed: {error}') from error
        print(f'Finished {label} in {monotonic() - start:.1f}s', flush=True)

    remaining = iter(tasks)
    with ThreadPoolExecutor(max_workers=limit) as pool:
        pending = set()
        while True:
            while len(pending) < limit:
                task = next(remaining, None)
                if task is None:
                    break
                pending.add(pool.submit(timed, *task))
            if not pending:
                return
            done, pending = wait(pending, return_when=FIRST_COMPLETED)
            for future in done:
                future.result()
