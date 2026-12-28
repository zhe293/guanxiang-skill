"""Run in book/ after editing chapters or diagrams. Embeds step illustrations in the offline application."""
import base64,tempfile
from pathlib import Path as P
import os,sys
os.environ['GX_DRAFT']='1'
tmp=tempfile.TemporaryDirectory()
sys.argv=['export',tmp.name]
exec(P('build.py').read_text(encoding='utf-8-sig').split('build([1,2,3,4,5,6,0],True)')[0])
books=[[] for _ in range(6)]
original=illustrated
def illustrated(title,rows,*args):
 v=vol.index(toc[-1][1]) if toc[-1][0]==1 else vol.index(next(r[1] for r in reversed(toc) if r[0]==1))
 if v and title in plates:books[v-1].append([title,[[h,t,c] for (h,t),c in zip(rows,plates[title])]])
 original(title,rows,*args)
build([1,2,3,4,5,6,0],True)
images={}
d=z.open()
for book in books:
 for title,steps in book:
  for _,_,code in steps:
   if code in images:continue
   p=d.new_page(width=138,height=102)
   mini(code,69,51,107)
   images[code]=base64.b64encode(p.get_pixmap(matrix=z.Matrix(3,3)).tobytes()).decode()
print([len(book) for book in books],len(images),sum(len(s) for book in books for _,s in book))
f=P('../app/index.html')
html=f.read_text(encoding='utf8')
tag='<script id="atlasData" type="application/json">'
block=tag+json.dumps([books,images],ensure_ascii=False).replace('</','<\\/')+'</script>'
if tag in html:html=html.split(tag)[0]+block+html.split(tag)[1].split('</script>',1)[1]
else:html=html.replace('<script src="lunar.js">',block+'<script src="lunar.js">')
f.write_text(html,encoding='utf8')
