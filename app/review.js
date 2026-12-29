// Offline notebook. Only an explicit case save may persist field values.
;(()=>{
 const key='guanxiang.study.1'
 const pages=JSON.parse($('atlasPages').textContent)
 const atlasId=r=>r.page?atlasBooks[r.vol].findIndex(([t])=>pages[t]===r.page):r.id
 const groups={recent:'进度',stars:'收藏',miss:'错题',cases:'案例'}
 const empty={recent:[],stars:[],miss:[],cases:[]}
 let db=empty
 try{const x=JSON.parse(localStorage.getItem(key));if(x&&Object.keys(groups).every(k=>Array.isArray(x[k])))db=x}catch{}
 const el=(tag,txt,cls)=>{
  const node=document.createElement(tag)
  if(txt!=null)node.textContent=txt
  if(cls)node.className=cls
  return node
 }
 const button=(txt,fn,cls)=>{const b=el('button',txt,cls);b.type='button';b.onclick=fn;return b}
 const dialog=el('dialog');dialog.id='notebook'
 document.body.append(dialog)
 const entry=button('',()=>list('recent'))
 entry.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4Q5 2 7 2H17Q19 2 19 4V21L12 16L5 21Z"/></svg><span>复习</span>'
 $('dock').append(entry)
 const resume=button('',()=>restore(db.recent[0]));resume.id='resumeStudy'
 document.querySelector('.panel').before(resume)
 const title=r=>r.kind==='lesson'?'P'+r.id+' · '+(N[r.id]?.[0]||'返回本卷目录'):r.kind==='atlas'?(atlasBooks[r.vol][atlasId(r)]?.[0]||'返回本卷目录'):r.title+(r.exact?' · 整除':'')
 const meta=r=>V[r.vol][0]+'　'+({lesson:'原课',atlas:'图解',walk:r.quiz?'练习':'演示',case:'本机案例'}[r.kind])+(r.pos!=null?' · 第 '+(r.pos+1)+' 步':'')
 const same=(a,b)=>a.vol===b.vol&&a.kind===b.kind&&(a.kind==='atlas'?atlasId(a)===atlasId(b):a.id===b.id)
 function refresh(){
  const r=db.recent[0]
  resume.hidden=!r
  if(r)resume.replaceChildren(el('small','继续上次　/　'+meta(r)),el('b',title(r)+'　›'))
  document.querySelectorAll('.gxStar').forEach(b=>b.update())
 }
 function shell(name,close=()=>dialog.close()){
  const head=el('div',null,'nbHead')
  head.append(el('b',name),button('关闭',close))
  dialog.replaceChildren(head)
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
 }
 function write(group,items){
  const next={...db,[group]:items}
  try{if(Object.keys(groups).every(k=>!next[k].length))localStorage.removeItem(key)
   else localStorage.setItem(key,JSON.stringify(next))
  }catch{shell('未能保存');dialog.append(el('p','请检查本机可用空间。'));return false}
  db=next;refresh();return true
 }
 function put(k,r){return write(k,[r,...db[k].filter(x=>k==='recent'?x.vol!==r.vol:!same(x,r))])}
 function star(r){
  const b=button('',()=>db.stars.some(x=>same(x,r))?write('stars',db.stars.filter(x=>!same(x,r))):put('stars',r),'gxStar')
  b.update=()=>{const yes=db.stars.some(x=>same(x,r));b.textContent=yes?'★ 已收藏':'☆ 收藏';b.setAttribute('aria-pressed',String(yes))}
  b.update();return b
 }
 function rememberItem(r,node){
  put('recent',r)
  node.querySelector('.gxStar')?.remove()
  node.append(star(r))
 }
 window.reviewLesson=id=>rememberItem({kind:'lesson',vol:v,id:Number(id)},$('reader').querySelector('h3'))
 window.reviewPage=page=>{
  if(page==='atlas')rememberItem({kind:'atlas',vol:v,id:$('atlasMenu').selectedIndex,page:pages[atlasBooks[v][$('atlasMenu').selectedIndex][0]],pos:atlasPos},$('atlasHead'))
  if(page==='result'&&$('walkActions')){
   const row=el('div',null,'caseRow')
   row.append(button('＋ 保存案例',saveCase),button('分享学习卡',preview))
   $('result').querySelector('.caseRow')?.remove()
   $('walkActions').after(row)
  }
 }
 const step=(s,pos,quiz)=>{
  const exact=v===0&&$('mode').selectedIndex===2&&(+$('a').value + +$('b').value)%6===0
  return {kind:'walk',vol:v,id:[s.lesson,v===1&&pos>=3?pos-2:pos,document.getElementById('mode')?.selectedIndex,document.getElementById('kind')?.selectedIndex,exact].join('-'),title:s.title,pos,quiz,exact,lesson:s.lesson,
  options:Object.fromEntries(['mode','kind','topic','part'].filter(id=>$(id)?.tagName==='SELECT').map(id=>[id,$(id).selectedIndex]))}}
 window.reviewStep=(s,pos,quiz,solved)=>{
  const r=step(s,pos,quiz)
  rememberItem(r,$('walkIndex'))
  if(solved&&db.miss.some(x=>same(x,r)))write('miss',db.miss.filter(x=>!same(x,r)))
 }
 window.reviewMiss=(s,pos)=>put('miss',step(s,pos,true))
 function restore(r){
  if(!r)return
  dialog.close()
  if(r.kind==='walk'){
   pick(r.vol,true)
   for(const [id,n] of Object.entries(r.options))if($(id))$(id).selectedIndex=n
   if(v===0&&$('mode').selectedIndex===2){
    $('a').value=r.exact?2:1
    $('b').value=r.exact?4:7
   }
   visibility();submitNow()
   if(!$('inputError').hidden)return
   if(!window.resumeWalk(r.title,r.quiz,r.pos,r.lesson))$('dock').children[3].click()
   return
  }
  pick(r.vol)
  if(r.kind==='lesson'){if(N[r.id])read(r.id);else $('dock').children[3].click();return}
  if(r.kind==='atlas'){
   if(!atlasBooks[v][atlasId(r)]){$('dock').children[2].click();openShelf();return}
   $('atlasMenu').selectedIndex=atlasId(r);showAtlas(null);showAtlas(r.pos)
   $('dock').children[2].click();return
  }
  for(const x of $('fields').querySelectorAll('input,select'))if(Object.prototype.hasOwnProperty.call(r.inputs,x.id))x.value=r.inputs[x.id]
  visibility();submitNow()
 }
 function list(k){
  shell('我的复习')
  const tabs=el('div',null,'nbTabs')
  for(const [id,label] of Object.entries(groups))tabs.append(button(label+' '+db[id].length,()=>list(id),id===k?'active':''))
  dialog.append(tabs)
  const info=el('p',({recent:'每卷保留最近一步。演示和练习用课例重算，不记录你的输入。',stars:'收藏图解、原课或演示中的一步，点标题即可重看。',miss:'答错的步骤会留在这里。用课例重练，答对后自动移出。',cases:'仅保存你主动添加的案例。点标题载入原始输入并重新计算。'})[k])
  dialog.append(info)
  const search=el('input');search.placeholder='搜索卷名、课号或标题';search.type='search'
  const box=el('div')
  function draw(){
   box.replaceChildren()
   const q=search.value.trim().toLowerCase()
   for(const r of db[k]){
    if(!(title(r)+meta(r)).toLowerCase().includes(q))continue
    const row=el('div',null,'nbRow'),go=button('',()=>restore(r))
    go.append(el('small',meta(r)),el('b',title(r)))
    row.append(go,button(k==='stars'?'取消':'删除',()=>confirmRemove(k,r)))
    box.append(row)
   }
   if(!box.children.length)box.append(el('p',q?'没有匹配的记录。':'暂无'+groups[k]+'记录。','nbEmpty'))
  }
  search.oninput=draw
  if(db[k].length)dialog.append(search)
  dialog.append(box);draw()
  if(db[k].length)dialog.append(button('清空全部'+groups[k],()=>confirmRemove(k),'nbClear'))
 }
 function confirmRemove(k,r){
  shell('确认删除',()=>list(k))
  dialog.append(el('p',r?'移除「'+title(r)+'」？':'清空全部 '+db[k].length+' 条'+groups[k]+'记录？此操作无法撤销。'),
   button('取消',()=>list(k)),button('确认删除',()=>{if(write(k,r?db[k].filter(x=>x!==r):[]))list(k)},'nbPrimary'))
 }
 function saveCase(){
  shell('保存到本机')
  const name=el('input');name.maxLength=40;name.placeholder=V[v][0]+' · 案例 '+(db.cases.length+1)
  dialog.append(el('p','将保存本次填写的内容，可能包含出生日期、时间等。可以在复习页删除。'),name,
   button('确认保存',()=>{
    const inputs=Object.fromEntries([...$('fields').querySelectorAll('input,select')].filter(x=>!x.parentNode.hidden).map(x=>[x.id,x.value]))
    if(put('cases',{kind:'case',vol:v,id:Date.now(),title:name.value.trim()||name.placeholder,inputs}))list('cases')
   },'nbPrimary'))
 }
 function preview(){
  const tips=['从下往上数六爻。余零取第六爻，只改变动爻，另一卦为体。','面向朝向，沿二十四山转十二格找到坐山。先写坐山，再写朝向。','普通盘从大安起正月，月位起初一，日位起子时。起点也算一次。','先按年、月、日、时排四柱，第三列上方是日主。查月支藏干后再逐一比较。','先定局数，再按阴逆阳顺排地盘，找旬首和时干落宫。','先分清眉间与额中，再区分眼角和眼下。观察时注意表情与拍摄角度。']
  const card='观象笔记　/　'+V[v][0]+'\n\n'+tips[v]+'\n\n复习原课 P'+focusLesson+' · '+N[focusLesson][0]
  shell('学习卡预览')
  const send=el('a','选择分享方式','nbPrimary')
  if(window.desktopMedia){
   send.textContent='保存文字卡'
   send.href='data:text/plain;charset=utf-8,'+encodeURIComponent(card)
   send.download='观象学习卡.txt'
  }else send.href='guanxiang://share/card?text='+encodeURIComponent(card)
  dialog.append(el('p','仅分享下方文字，不包含个人输入和推演结果。'),el('div',card,'nbCard'),send)
 }
 refresh()
})()
