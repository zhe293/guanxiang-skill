// Editorial crosswalk. Keep course calculations separate from the comparison.
module.exports=function compare(input,run){
 const {scene,date,time,calendar='solar',leap,birth,annual,face,arrival}=input
 const config=new Map([['办事',[0,1,0]],['财运',[1,1,2]],['婚姻',[2,2,1]],['住宅',[8,3,3]]])
 if(!config.has(scene))throw Error('scene 请选择办事、财运、婚姻或住宅')
 if(input.nums||input.topic!=null||input.kind!=null)throw Error('合参按场景自动选题，请使用起问日期和时间')
 const [m,k,q]=config.get(scene),event={date,time,calendar,leap}
 const notes=[],extra={}
 const get=(method,topic,kind=0,source=event,year)=>run({...source,method,topic,kind,annual:year},true)
 const main=get('meihua',m),palaces=get('qimen',q)
 let six
 if(scene!=='住宅')six=get('liuren',0,k)
 else{
  if(face!=null)extra.home=run({method:'home',face})
  else notes.push('无门向，跳过二十四山。')
  if(arrival===true)six=get('liuren',0,k)
  else if(arrival?.date&&arrival.time)six=get('liuren',0,k,{date:arrival.date,time:arrival.time,calendar:arrival.calendar,leap:arrival.leap})
  else notes.push('P63 需要到宅时间。若起问时即到宅，传 arrival=true。')
 }
 if(scene==='财运'||scene==='办事'||scene==='婚姻'){
  if(birth?.date&&birth.time){
   const b=scene==='婚姻'?(birth.role==='男命'?2:birth.role==='女命'?3:0):annual!=null?(scene==='财运'?4:5):0
   const natal=get('bazi',b,0,{date:birth.date,time:birth.time,calendar:birth.calendar,leap:birth.leap},annual)[0]
   extra.birth={date:natal.date,time:natal.time,pillars:natal.pillars,...natal.results.bazi}
   if(!b)notes.push('仅列出生四柱。婚姻分支需要明确课例角色，事业或财运流年需要 annual。')
  }else notes.push('无完整出生日期与时间，跳过八字。')
 }
 const rows=main.map((r,i)=>{
  const a=r.results.meihua,b=six?.[six.length===1?0:i],l=b?.results.liuren,c=palaces[i].results.qimen
  const evidence=[],context=[]
  function add(method,signal,basis){evidence.push({method,signal,basis})}
  const f=a.facts
  add('梅花',m===2&&f.code===2?'迟缓':['平稳','耗力','可推进','受阻','可推进'][f.code],f.reason)
  if(f.obstacles)context.push('梅花过程中有'+f.obstacles+'处克体，需与末段分读。')
  if(l){
   const u=l.facts
   const sign=(k===1?['平稳','迟缓','可推进','受阻','可推进','未定']:['平稳',k===3?'受阻':'迟缓','可推进','受阻','平稳','受阻'])[u.index]
   add('小六壬',sign,u.reason)
   if(k===1)context.push('小六壬只对照办事进度，不能据此判断收入。')
   if(k!==3)context.push('主体仅作初筛，另查 P58 日加时修正，冲突时保留两条。')
  }
  const target=c.facts
  if(q===3){
   add('奇门',target.clash?'受阻':'未定','P167 '+(target.clash?'时克日':'未见时克日，不能反推有利'))
  }else{
   const {door,flags,palace}=target
   const sig=({开:'可推进',生:'可推进',伤:'耗力',杜:'受阻',死:'受阻',惊:'受阻',休:'迟缓'})[door]||'未定'
   add('奇门',flags.includes('旬空')?'未定':sig,palace+' '+door+'门，'+(flags.join('、')||'四害未见'))
   if(flags.length)context.push('奇门原宫见四害，须结合五盘；旬空不以原门定向。')
  }
  const groups=['可推进','平稳','受阻','耗力','迟缓','未定'].map(signal=>({signal,methods:evidence.filter(x=>x.signal===signal).map(x=>x.method)})).filter(x=>x.methods.length)
  const common=groups.filter(g=>g.signal!=='未定'&&g.methods.length>1)
  const active=groups.filter(g=>g.signal!=='未定')
  const contrast=active.length>1?active.map(g=>g.methods.join('、')+'看'+g.signal).join('；'):''
  const brief={date:r.date,time:r.time,sample:r.sample,evidence,common,contrast,context}
  if(!r.sample)brief.charts={meihua:a,qimen:c,...(l?{liuren:{date:b.date,time:b.time,...l}}:{})}
  return brief
 })
 return {scene,scope:'按末段、主体和所取宫门对照局部象义。标签为整理约定，非原课评分。出生盘与实测坐向仅作背景。相同输入非独立证据，不投票或估算准确率。',notes,extra,rows,...(time==null?{warning:'缺起问时间，以下为13个候选，不合并为结论。'}:{})}
}
