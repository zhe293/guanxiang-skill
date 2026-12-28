import pathlib as pl,tarfile,io,os,zipfile
P=pl.Path
P('发布').mkdir(exist_ok=True)
s=P('index.html').read_text(encoding='utf8')
for f in ('lunar.js','data.js','app.js'):
 s=s.replace('<script src="'+f+'"></script>','<script>'+P(f).read_text(encoding='utf8').replace('</script>','<\\/script>')+'</script>')
P('study.html').write_text(s,encoding='utf8')
sh=b'''#!/bin/sh
cd "$(dirname "$0")" || exit 1
for b in chromium google-chrome microsoft-edge chromium-browser; do
 if command -v "$b" >/dev/null; then exec "$b" --app="file://$PWD/study.html"; fi
done
exec xdg-open "$PWD/study.html"
'''
with tarfile.open('发布/观象笔记_Linux.tar.gz','w:gz') as t:
 for name,data in [('study.html',P('study.html').read_bytes()),('start.sh',sh),('icon.png',P('res/drawable/icon.png').read_bytes())]:
  f=tarfile.TarInfo('Guanxiang/'+name);f.mode=0o755 if name.endswith('sh') else 0o644;f.size=len(data);t.addfile(f,io.BytesIO(data))
with tarfile.open('发布/观象笔记_Linux.tar.gz') as t:assert t.extractfile('Guanxiang/study.html').read()==P('study.html').read_bytes()


