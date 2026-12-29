// Run after python stage.py. Compare the packaged browser engine with the Skill CLI.
const test=require('node:test'),assert=require('node:assert/strict')
const {readFileSync}=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {execFileSync}=require('node:child_process')
const app=path.join(__dirname,'../app')
if(!require('node:fs').existsSync(path.join(app,'assets/engine.js'))){
 execFileSync(process.platform==='win32'?'python':'python3',['stage.py'],{cwd:app})
}
const ctx={window:{},...require(path.join(app,'lunar.js'))}
vm.runInNewContext(readFileSync(path.join(app,'assets/engine.js'),'utf8'),ctx)
for(const scene of ['办事','财运','婚姻','住宅'])test(scene+' • 48 个时间点与 Skill 逐项核对',()=>{
 const cases=Array.from({length:48},(_,i)=>({method:'compare',scene,date:['2017-09-28','2019-06-18','2023-03-23','2026-12-22'][i%4],time:String(i%24).padStart(2,'0')+':'+(i<24?'00':'59'),...(scene==='住宅'&&i%2?{face:'午',arrival:{date:'2026-01-12',time:'14:30'}}:{})}))
 const ref=JSON.parse(execFileSync(process.execPath,[path.join(__dirname,'../guanxiang/scripts/derive.cjs')],{input:JSON.stringify(cases),maxBuffer:24*1024*1024}))
 for(const [i,x] of cases.entries()){
  const actual=JSON.parse(JSON.stringify(ctx.window.studyRun(x)))
  assert.deepEqual(actual,ref[i])
  const row=actual.rows[0]
  assert.equal(row.evidence.length,scene==='住宅'&&!x.arrival?2:3)
  assert.ok(row.evidence.every(d=>d.basis&&!/undefined|NaN/.test(d.basis)))
 }
})
test('拒绝无效日期',()=>assert.throws(()=>ctx.window.studyRun({method:'compare',scene:'办事',date:'2025-02-29',time:'12:00'})))
