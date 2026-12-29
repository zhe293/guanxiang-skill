"""Share the offline calculation engine and UI across the four packages."""
import json, os, re, sys, base64
from pathlib import Path as P
import fitz

def engine():
    root=P('../guanxiang/scripts')
    compare=(root/'compare.cjs').read_text(encoding='utf8').replace('module.exports=function','function')
    source=(root/'derive.cjs').read_text(encoding='utf8').split('\n',1)[1].split("try{const data=JSON.parse(require('fs')")[0]
    source=source.replace("require('./compare.cjs')","compare")
    assert 'require(' not in source
    return ';(()=>{\n'+compare+'\n'+source+'\nwindow.studyRun=run\n})();'

def main():
    root=P('assets')
    root.mkdir(exist_ok=True)
    s=P('index.html').read_text(encoding='utf-8-sig')
    s=s.replace('3.3.3</','4.0.0</')
    links=''
    for name in ('android','practice','review','studio'):
        path=P(name+'.css')
        (root/path).write_bytes(path.read_bytes())
        links+='<link rel="stylesheet" href="'+path.name+'">'
    (root/'engine.js').write_text(engine(),encoding='utf8')
    scripts=''
    for name in ('lunar','data','app','engine','android','practice','review','studio'):
        path=P(name+'.js')
        if name!='engine': (root/path).write_bytes(path.read_bytes())
        if name not in ['lunar','data','app']: scripts+='<script src="'+path.name+'"></script>'
    s=s.replace('</style>','</style>'+links).replace('</html>',scripts+'</html>')
    assert 'src="studio.js"' in s
    (root/'index.html').write_text(s,encoding='utf8')

def desktop():
    root=P('assets')
    s=(root/'index.html').read_text(encoding='utf8')
    for name in ('android','practice','review','studio'):
        data=(root/(name+'.css')).read_text(encoding='utf-8-sig')
        s=s.replace('<link rel="stylesheet" href="'+name+'.css">','<style>'+data+'</style>')
    def encoded(p):return base64.b64encode(p.read_bytes()).decode()
    pdf=root/'Guanxiang-Complete.pdf'
    media={f.as_posix()[7:]:'data:image/'+('jpeg' if f.suffix=='.jpg' else f.suffix[1:])+';base64,'+encoded(f) for f in (root/'plates').iterdir() if f.suffix in ('.png','.jpg','.webp')}
    media['book']='data:application/pdf;base64,'+encoded(pdf)
    def inline(m):
        js=(root/m[1]).read_text(encoding='utf-8-sig')
        if m[1]=='app.js':
            js=js.replace('+N[i][3][k]+','+desktopMedia[N[i][3][k]]+')
            js=re.sub(r"\.src=(atlasImages\[.*?\]\])",r".src=desktopMedia[\1]",js)
            js=js.replace('.src=atlasImages[id]', '.src=desktopMedia[atlasImages[id]]')
        if m[1]=='android.js':
            js=js.replace(".src='plates/page'+(n-1)+'.webp'",".src=desktopMedia['plates/page'+(n-1)+'.webp']")
        return '<script>'+js.replace('</script>','<\\/script>')+'</script>'
    inject='<script>window.desktopMedia='+json.dumps(media,separators=(',',':'))+';</script>'
    s=s.replace('<script src="lunar.js">',inject+'<script src="lunar.js">',1)
    return re.sub(r'<script src="([a-z]+\.js)"></script>',inline,s)
if __name__=='__main__':main()
