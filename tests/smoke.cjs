const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process')
const exe=(name,args=[],input='')=>spawnSync(process.execPath,[path.resolve(__dirname,'../guanxiang/scripts/'+name+'.cjs'),...args],{input,encoding:'utf8'})
function read(x){let r=exe('derive',[],JSON.stringify(x));assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout)}
test('四柱与奇门课例',()=>{
 assert.deepEqual(read({date:'2009-08-10',time:'07:30'})[0].pillars,['己丑','壬申','丁亥','甲辰'])
 assert.match(read({date:'2017-09-28',time:'20:43'})[0].results.qimen.detail,/开门在7宫/)
})
test('不强行补时辰、闰月和无效日期',()=>{
 const a=read({date:'2019-06-18'});assert.equal(a.length,13);assert.ok(a.every(x=>x.sample))
 assert.equal(read({date:'2023-02-01',calendar:'lunar',leap:true,time:'15:00'})[0].date,'2023-03-22')
 assert.notEqual(exe('derive',[],JSON.stringify({date:'2023-02-29'})).status,0)
})
test('报数、小六壬和入户门',()=>{
 assert.match(read({method:'meihua',nums:[1,7]}).detail,/第2爻/)
 assert.match(read({date:'2019-09-12',time:'16:30',kind:4})[0].results.liuren.result,/大安/)
 assert.equal(read({method:'home',face:'午'}).mountain,'子')
})
test('标注输出及防覆盖',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'guanxiang-test-'))
 const args=['tiny.png','marks.json','page.html'].map(f=>path.join(dir,f))
 t.after(()=>{for(const f of args)if(fs.existsSync(f))fs.unlinkSync(f);fs.rmdirSync(dir)})
 fs.writeFileSync(args[0],Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII=','base64'))
 fs.writeFileSync(args[1],JSON.stringify({marks:[{label:'</script><script>bad()',type:'point',points:[[500,500]]}]}))
 assert.equal(exe('annotate',args).status,0);const html=fs.readFileSync(args[2],'utf8')
 assert.ok(html.includes('data:image/png;base64,'));assert.ok(!html.includes('<script>bad()'))
 assert.notEqual(exe('annotate',args).status,0)
})

test('P10、14、23 分题取法',()=>{
 for(let topic=0;topic<9;topic++){
 const r=read({method:'meihua',topic,date:'2019-12-02',time:'07:30'})[0].results.meihua
 assert.doesNotMatch(JSON.stringify(r),/undefined|NaN/)
 if(topic===7)assert.match(r.reading,/不分体用/)
 if(topic===5)assert.doesNotMatch(r.reading,/过程一/)
 if(topic===8)assert.match(r.reading,/共 2 处。水克火，课中再取土/)
 }
})
test('P37–42 二十四向逐宫覆盖、P50 尺面',()=>{
 for(const face of '壬子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥'){
 const r=read({method:'home',face})
 assert.match(r.cells.join(''),/^[凶吉平]{9}$/)
 if(face==='午')assert.equal(r.cells.join(''),'凶吉平凶平吉吉平凶')
 }
 assert.match(read({method:'home',face:'午',len:4.4}).detail,/迎福/)
})
test('P65、90、165–168 课例',()=>{
 assert.match(read({method:'liuren',date:'2019-09-12',time:'16:30',kind:4})[0].results.liuren.reading,/阴留连.*阳速喜.*阳小吉.*阳大安/)
 assert.match(read({method:'bazi',date:'1980-02-14',time:'09:30',topic:4,annual:2020})[0].results.bazi.reading,/主运（正财）.*辅运（正官）/)
 for(const topic of [1,2,3]){
 const r=read({method:'qimen',date:'2017-09-28',time:'20:43',topic})[0].results.qimen
 assert.match(r.reading,[null,/P165 同组/,/太阴取暗中相助.*丁取转机/,/厨房东侧.*金克木.*厨房西南侧.*木克土/][topic])
 }
})
const source=fs.readFileSync(path.join(__dirname,'../guanxiang/scripts/derive.cjs'),'utf8')
const engine=new Function('require',source.slice(0,source.indexOf('try{const data=JSON.parse'))+';return {transfer,spirit,repeatRead,run,house}')(require('module').createRequire(path.resolve(__dirname,'../guanxiang/scripts/derive.cjs')))
test('P68、71–73 穷举三位和四位含阴阳',()=>{
 const a=['大安','留连','速喜','赤口','小吉','空亡']
 let n=0
 for(let i=0;i<216;i++){
 const ids=[i%6,Math.floor(i/6)%6,Math.floor(i/36)]
 const t=engine.spirit(ids,a)
 assert.equal(t.includes('检索词'),new Set(ids).size===2)
 if(t.includes('检索词'))n++
 }
 assert.equal(n,90)
 for(let i=0;i<12**4;i++){
 const rows=[0,1,2,3].map(k=>Math.floor(i/12**k)%12).map(x=>(x<6?'阴':'阳')+a[x%6])
 const r=engine.repeatRead(rows,a)
 assert.doesNotMatch(r,/undefined|NaN/)
 assert.equal(r.includes('三位优先'),a.some(t=>rows.filter(x=>x.endsWith(t)).length===3))
 }
 assert.match(engine.repeatRead(['阴赤口','阳大安','阳大安','阴速喜'],a),/月赤口 → 四/)
 assert.match(engine.repeatRead(['阳速喜','阳速喜','阴速喜','阴大安'],a),/双阳速喜＋阴速喜 → 四/)
})
test('分宫转移互逆，P164 近远实例',()=>{
 assert.deepEqual(engine.transfer(4),[7,2])
 assert.deepEqual(engine.transfer(9),[6,3])
 for(const n of [1,2,3,4,6,7,8,9])assert.equal(engine.transfer(engine.transfer(n)[0])[1],n)
 for(let m=1;m<=12;m++)for(let h=0;h<24;h++){
 const r=engine.run({method:'qimen',date:'2024-'+String(m).padStart(2,'0')+'-15',time:String(h).padStart(2,'0')+':30'})[0].results.qimen
 assert.match(r.reading,/近空 → .*远空 → /)
 assert.doesNotMatch(r.reading,/undefined|NaN/)
 }
})
test('P43、98、101、110 及起年边界',()=>{
 assert.equal(engine.house(12).entry,'南')
 for(let k=0;k<24;k++)assert.ok(!engine.house(k).candidates.includes(engine.house(k).entry))
 const x={method:'bazi',topic:5,date:'1980-02-14',time:'09:30',annual:2020}
 const r=read(x)[0].results.bazi.reading
 assert.match(r,/木、东方.*火、南方.*金、西方.*2064甲申、2065乙酉/)
 assert.match(r,/刃煞查巳：日巳、时巳/)
 assert.match(read({...x,topic:6})[0].results.bazi.reading,/日支藏.*年干.*月干.*时干/)
 assert.throws(()=>engine.run({...x,annual:2100}))
 assert.match(engine.run({...x,date:'1988-06-12',annual:2025})[0].results.bazi.reading,/辰查天喜在巳年，2025年相合/)
})

test('合参保留同向和分歧，区分出生时间与到宅时间',()=>{
 const x={method:'compare',scene:'婚姻',date:'2017-09-28',time:'20:43'}
 const r=read(x).rows[0]
 assert.deepEqual(r.common[0].methods,['梅花','奇门'])
 assert.match(r.contrast,/迟缓/)
 assert.equal(read({...x,time:null}).rows.length,13)
 const h={...x,scene:'住宅',face:'午'}
 assert.equal(read(h).rows[0].evidence.length,2)
 assert.equal(read({...h,arrival:true}).rows[0].evidence.length,3)
 assert.equal(read({...h,arrival:{date:'2020-01-01',time:'13:00'}}).rows[0].charts.liuren.date,'2020-01-01')
 for(const scene of ['财运','办事']){
 const y=read({...x,scene,birth:{date:'1980-02-14',time:'09:30'},annual:2020})
 assert.equal(y.extra.birth.pillars[2],'丁巳')
 assert.equal(y.rows[0].evidence.length,3)
 }
})

test('P102 月干正财不能照抄年干规则，P107 年支不能跨柱取印与食伤',()=>{
 const run=date=>read({method:'bazi',topic:6,date,time:'10:00'})[0].results.bazi.reading
 assert.match(run('1990-01-07'),/月干正财 · P102，.*?月支未藏食神或伤官/)
 assert.match(run('1993-03-07'),/年柱组合尚缺年支正印、年支食伤/)
 assert.match(run('1994-06-01'),/年支同藏正印与食伤，四支见刃煞/)
 assert.match(run('1991-04-06'),/刃煞与月藏正印并见/)
 assert.match(run('1991-04-06'),/完整十二长生/)
})
test('小六壬分题速断与奇门课例',()=>{
 const r=read({method:'liuren',date:'2019-06-18',time:'10:00',kind:1})[0].results.liuren.reading
 assert.match(r,/P57.*行人/)
 const q=topic=>read({method:'qimen',date:'2017-09-28',time:'20:43',topic})[0].results.qimen.reading
 assert.match(q(0),/天干火土同局，地支水土同局/)
 assert.match(q(0),/P148/)
 assert.match(q(2),/P166 · 离九复算/)
 assert.doesNotMatch(q(1),/P166 · 离九复算/)
})
