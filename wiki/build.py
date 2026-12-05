#!/usr/bin/env python3
"""wiki/data.json(문서 목록) + wiki/wiki_core.js → ../tessol-wiki.js, ../tessol-wiki.min.js
data.json에는 CMS에 실제로 저장된 문서만 넣는다(저장 스크립트가 갱신)."""
import json, subprocess, sys, pathlib
here = pathlib.Path(__file__).resolve().parent
data = json.loads((here / (sys.argv[1] if len(sys.argv) > 1 else 'data.json')).read_text(encoding='utf-8'))
# 고아 문서 검사: 묶음 없는 문서, 없는 묶음
gids = {g['id'] for g in data['groups']}
bad = [d['u'] for d in data['docs'] if d['g'] not in gids]
if bad: sys.exit('묶음 없는 문서: %s' % bad)
for d in data['docs']:
    if not d['u'].startswith('/wiki/'): sys.exit('주소 오류: ' + d['u'])
core = (here / 'wiki_core.js').read_text(encoding='utf-8')
out = 'window.__TESSOL_WIKI_DATA=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n' + core
dst = here.parent / 'tessol-wiki.js'
dst.write_text(out, encoding='utf-8')
subprocess.run(['npx', '-y', 'terser', str(dst), '-c', '-m', '-o', str(here.parent / 'tessol-wiki.min.js')], check=True)
print('ok', len(out), (here.parent / 'tessol-wiki.min.js').stat().st_size)
