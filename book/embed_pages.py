"""After export_steps.py, run python embed_pages.py path/to/Guanxiang-Complete.pdf (Pillow and PyMuPDF)."""
import base64,io,json,sys,fitz
from pathlib import Path
from PIL import Image
doc=fitz.open(sys.argv[1])
toc={title:n-1 for level,title,n in doc.get_toc() if level==2}
path=Path('../app/index.html')
html=path.read_text(encoding='utf8')
books=json.loads(html.split('id="atlasData" type="application/json">')[1].split('</script>')[0])[0]
pages={}
for book in books:
 for title,steps in book:
  page=doc[toc[title]]
  pix=page.get_pixmap(matrix=fitz.Matrix(2,2))
  buf=io.BytesIO()
  Image.frombytes('RGB',(pix.width,pix.height),pix.samples).save(buf,'WEBP',quality=88,method=2)
  pages[title]=base64.b64encode(buf.getvalue()).decode()
tag='<script id="atlasPages" type="application/json">'
if tag in html:html=html.split(tag)[0]+html.split(tag)[1].split('</script>',1)[1]
html=html.replace('<script src="lunar.js">',tag+json.dumps(pages,ensure_ascii=False)+'</script><script src="lunar.js">')
print(len(pages),len(html))
path.write_text(html,encoding='utf8')
