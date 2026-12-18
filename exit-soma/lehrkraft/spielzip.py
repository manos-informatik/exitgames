"""Nur die fertige Webausgabe für die Teams verpacken."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path('dist')
with ZipFile('SOMA-Spiel.zip', 'w') as archive:
    for source in sorted(root.rglob('*')):
        if source.is_file():
            info = ZipInfo(source.relative_to(root).as_posix(), (2026, 12, 18, 12, 0, 0))
            archive.writestr(info, source.read_bytes(), compress_type=ZIP_DEFLATED)

with ZipFile('SOMA-Lehrkraft.zip', 'w') as archive:
    notes = ['KONZEPT.md', 'lehrkraft/README.md', 'lehrkraft/Karten.md',
             'lehrkraft/Reserve.html', 'SOMA-Material.zip', 'SOMA-Spiel.zip',
             'README.md', 'patchnotes.md', 'ToDo.md','build.js','package.json','package-lock.json']
    paths = [Path(name) for name in notes]
    for folder in ('src', 'dist', 'design', 'tests', 'material', 'lehrkraft'):
        paths.extend(p for p in Path(folder).rglob('*') if p.is_file() and p.suffix in
                     ('.js','.py','.zip','.md','.html','.txt','.svg','.css'))
    for path in sorted(set(paths)):
        info = ZipInfo(path.as_posix(), (2026, 12, 18, 12, 0, 0))
        archive.writestr(info, path.read_bytes(), compress_type=ZIP_DEFLATED)
