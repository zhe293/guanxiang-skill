"""Split only Android's embedded offline media. Run from app/ after staging assets."""
import base64,json,re,sys,fitz,shutil,hashlib
from PIL import Image
from pathlib import Path
root=Path('assets')
media=root/'plates'
media.mkdir(exist_ok=True)
def store(name, data):
    file=media/name
    file.write_bytes(base64.b64decode(data,validate=True))
    return file.relative_to(root).as_posix()
pdf=Path(sys.argv[1])
book=fitz.open(pdf)
assert '3.3.5' in book[0].get_text() and len(book)==147
shutil.copyfile(pdf,root/'Guanxiang-Complete.pdf')
toc=book.get_toc()
numbers={title:n for level,title,n in toc if level==2}
catalog={'toc':[[1,'封面',1]]+toc,'count':len(book)}
digest=hashlib.sha256(pdf.read_bytes()).hexdigest()
cache=Path('classes/book.sha256')
render=not cache.exists() or cache.read_text()!=digest
for i in range(len(book)):
    dest=media/f'page{i}.webp'
    if render or not dest.exists():
        pix=book[i].get_pixmap(matrix=fitz.Matrix(2,2))
        Image.frombytes('RGB',(pix.width,pix.height),pix.samples).save(dest,'WEBP',quality=88,method=2)
cache.write_text(digest)
def split(m):
    pages=m[1]=='atlasPages'
    obj=json.loads(m[2])
    images=obj if pages else obj[1]
    for i,k in enumerate(images):
        images[k]=numbers[k] if pages else store(f'step{i}.png',images[k])
    return '<script id="'+m[1]+'" type="application/json">'+json.dumps(obj,ensure_ascii=False).replace('</','<\\/')+'</script>'
html=root/'index.html'
s,n=re.subn(r'<script id="(atlasPages|atlasData)" type="application/json">(.*?)</script>',split,html.read_text(encoding='utf8'),flags=re.S)
assert n==2
s=s.replace('<script src="android.js">','<script id="bookInfo" type="application/json">'+json.dumps(catalog,ensure_ascii=False)+'</script><script src="android.js">')
html.write_text(s,encoding='utf8')
data=root/'data.js'
prefix,value=data.read_text(encoding='utf8').split('=',1)
items=json.loads(value.strip().rstrip(';'))
for lesson,row in items[2].items():
    row[3]=[store(f'lesson{int(lesson)}-{i}.jpg',x) for i,x in enumerate(row[3])]
data.write_text(prefix+'='+json.dumps(items,ensure_ascii=False)+';',encoding='utf8')
script=root/'app.js'
s=script.read_text(encoding='utf8')
for token in ["data:image/jpeg;base64,","'data:image/png;base64,'+","'data:image/webp;base64,'+"]:
    assert token in s
    s=s.replace(token,'')
script.write_text(s,encoding='utf8')
