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
