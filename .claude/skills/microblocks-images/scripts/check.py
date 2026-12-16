#!/usr/bin/env python3
"""Check that PNGs contain a MicroBlocks script, and print the script.

Usage: check.py <file-or-folder>...

A picture saved by MicroBlocks ("save picture of script") carries the script in
a PNG text chunk. A screenshot, or a PNG that has been through an image
optimizer, looks the same but opens nothing when dropped into MicroBlocks.
Exits with status 1 if any file fails.
"""
import pathlib, struct, sys


def embedded_script(data):
    if not data.startswith(b'\x89PNG\r\n\x1a\n'):
        return None
    i = 8
    while i + 8 <= len(data):
        n, = struct.unpack('>I', data[i:i + 4])
        kind, body = data[i + 4:i + 8], data[i + 8:i + 8 + n]
        if kind == b'tEXt' and body.startswith(b'script\0'):
            return body[len(b'script\0'):].decode('utf-8', 'replace')
        i += 12 + n
    return None


def problems(script):
    if script is None:
        return ['no script inside. Is it a screenshot, or was it re-saved by another program?']
    found = []
    uses_display = any(k in script for k in ("'[display:", 'led_displayImage', 'scroll_text', 'displayCharacter'))
    depends = ' '.join(l for l in script.splitlines() if l.startswith('depends '))
    if uses_display and 'LED Display' not in depends:
        found.append("uses LED Display blocks but does not say depends 'LED Display'")
    return found


files = []
for arg in sys.argv[1:]:
    p = pathlib.Path(arg)
    files += sorted(p.rglob('*.png')) if p.is_dir() else [p]
if not files:
    sys.exit('no PNG files given')

failed = 0
for f in files:
    script = embedded_script(f.read_bytes())
    found = problems(script)
    failed += bool(found)
    print(f"{'FAIL' if found else 'ok'}  {f}")
    for msg in found:
        print(f'      {msg}')
    if script:
        print('\n'.join('      | ' + l for l in script.strip().splitlines()))
sys.exit(1 if failed else 0)
