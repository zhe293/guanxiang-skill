const fs=require('fs'),path=require('path')
const [src,config,out]=process.argv.slice(2)
if(!src||!config||!out||!out.endsWith('.html'))throw Error('node annotate.cjs photo.jpg marks.json output.html')
const type={'.jpg':'jpeg','.jpeg':'jpeg','.png':'png','.webp':'webp'}[path.extname(src).toLowerCase()]
if(!type)throw Error('Use PNG, JPG or WebP')
const cfg=JSON.parse(fs.readFileSync(config,'utf8').replace(/^\uFEFF/,''))
const point=p=>Array.isArray(p)&&p.length===2&&p.every(x=>Number.isFinite(x)&&x>=0&&x<=1000)
if(!Array.isArray(cfg.marks))throw Error('Missing marks')
for(const m of cfg.marks){
 if(!m.label||!Array.isArray(m.points)||!m.points.every(point)||!m.points.length||m.pin&&!point(m.pin)||!['oval','arrow','brush','box','point'].includes(m.type)||m.type!=='point'&&m.points.length<2)throw Error('Invalid mark '+JSON.stringify(m))
}
const html=fs.readFileSync(path.join(__dirname,'overlay.html'),'utf8').replace('SOURCE_IMAGE','data:image/'+type+';base64,'+fs.readFileSync(src).toString('base64')).replace('MARK_DATA',()=>JSON.stringify(cfg).replace(/</g,'\\u003c'))
fs.writeFileSync(out,html,{flag:'wx'})
