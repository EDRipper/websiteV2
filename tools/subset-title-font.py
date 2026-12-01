"""Build public/fonts/wm.woff2 (titles) from the licensed UDC Working Man Sans
in fonts-src/ (gitignored, never deployed).

The licence forbids making the font available to others, so we only ship a
capitals-and-basic-punctuation subset with the names stripped (the face is
all caps anyway; lowercase maps to the same shapes). Re-run after adding a
character a title needs:  python tools/subset-title-font.py
(needs: pip install fonttools brotli)
"""
import subprocess, sys

CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,:;!?'’\"-&@$/()+#*%"
subprocess.run([
    sys.executable, '-m', 'fontTools.subset', 'fonts-src/UDC Working Man Sans.otf',
    f'--text={CHARS}', '--flavor=woff2', '--output-file=public/fonts/wm.woff2',
    '--layout-features=kern', '--no-hinting', '--name-IDs=', '--drop-tables+=meta',
], check=True)
