"""Anleitungen abgleichen und Spiel sowie Lehrkraftpaket getrennt verpacken."""
import sys
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, is_zipfile

guides = ['README.md', 'KONZEPT.md', 'ToDo.md', 'patchnotes.md', 'design/README.md',
          'lehrkraft/README.md', 'lehrkraft/Karten.md', 'lehrkraft/Reserve.html']
if '--before' in sys.argv or '--check' in sys.argv:
    old = Path('SOMA-Lehrkraft.zip')
    stale = guides
    if is_zipfile(old):
        with ZipFile(old) as z:
            stale = [p for p in guides if p not in z.namelist() or z.read(p) != Path(p).read_bytes()]
    if stale:
        print('Lehrkraftarchiv fehlt oder weicht ab · '+', '.join(stale), file=sys.stderr)
    sys.exit(int(bool(stale) and '--check' in sys.argv))

root = Path('dist')
with ZipFile('SOMA-Spiel.zip', 'w') as archive:
    for source in sorted(root.rglob('*')):
        if source.is_file():
            info = ZipInfo(source.relative_to(root).as_posix(), (2026, 12, 20, 12, 0, 0))
            archive.writestr(info, source.read_bytes(), compress_type=ZIP_DEFLATED)

with ZipFile('SOMA-Lehrkraft.zip', 'w') as archive:
    notes = guides + ['SOMA-Material.zip', 'SOMA-Spiel.zip', 'build.js', 'package.json', 'package-lock.json']
    paths = [Path(name) for name in notes]
    for folder in ('src', 'dist', 'design', 'tests', 'material', 'lehrkraft'):
        paths.extend(p for p in Path(folder).rglob('*') if p.is_file() and p.suffix in
                     ('.js','.py','.zip','.md','.html','.txt','.svg','.css'))
    for path in sorted(set(paths)):
        info = ZipInfo(path.as_posix(), (2026, 12, 20, 12, 0, 0))
        archive.writestr(info, path.read_bytes(), compress_type=ZIP_DEFLATED)
