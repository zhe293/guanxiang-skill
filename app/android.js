// Shared navigation adapter. Android loads local assets, desktop embeds the same pages.
;(() => {
 const body=document.body
 const root=document.documentElement
 const hero=document.querySelector('.hero')
 const nav=$('nav')
 const panel=document.querySelector('.panel')
 const result=$('result')
 const volumes=['梅花易数','阳宅风水','道传小六壬','子平八字','奇门遁甲','麻衣神相']
 const tabs=[
  ['工具','M12 2a10 10 0 1 0 .01 0 M15.7 8.3l-2 5.4-5.4 2 2-5.4z'],
  ['结果','M5 3h14v18H5z M9 8h6M9 12h6M9 16h3'],
  ['图解','M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z'],
  ['原课','M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14']
 ]
 const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
 nav.before(hero)
 document.querySelector('.brand').append($('toggle'))
 body.insertAdjacentHTML('afterbegin','<div id="topline"><button id="goBack" aria-label="返回">'+icon('M15 5l-7 7 7 7')+'</button><b id="sectionTitle"></b><button id="sectionAction"></button></div>')
 body.insertAdjacentHTML('beforeend','<div id="dock" role="navigation" aria-label="功能切换">'+tabs.map(([title,d])=>'<button>'+icon(d)+'<span>'+title+'</span></button>').join('')+'</div>')
 panel.insertAdjacentHTML('beforeend','<p id="inputError" role="alert" hidden></p>')
 $('library').prepend($('reader'))
 $('showSheet').hidden=true
 const redraw=drawSteps
 drawSteps=steps=>{
  redraw(steps)
  if(root.dataset.page==='atlas')window.reviewPage?.('atlas')
  $('atlasCount').textContent='第 '+(atlasPos+1)+' 步 / 共 '+steps.length+' 步'
 }
 drawSteps(atlasBooks[v][$('atlasMenu').selectedIndex][1])
 const pages=['home','result','atlas','library']
 let page='home',listY=0
 const stack=[]
 const dock=[...$('dock').children]
 function openPage(next,remember=true){
  if(next==='home') stack.length=0
  else if(remember&&page!==next){
   const prior=stack.findIndex(x=>x.page===next)
   if(prior>=0) stack.splice(prior)
   else stack.push({page,y:scrollY})
  }
  page=next
  root.dataset.page=page
  window.reviewPage?.(page)
  $('sectionTitle').textContent=volumes[v]+(root.classList.contains('bigType')?'':' · '+tabs[pages.indexOf(page)][0])
  $('sectionAction').textContent=({home:'',result:'改输入',atlas:'看整页',library:'搜原课'})[page]
  dock.forEach((btn,i)=>btn.setAttribute('aria-current',String(pages[i]===page)))
  window.scrollTo(0,0)
 }
 function back(){
  const opened=document.querySelector('#studio[open]')||document.querySelector('dialog[open]')
  if(opened){opened.close();return true}
  if(page==='library' && $('reader').childElementCount){
   $('reader').replaceChildren()
   window.scrollTo(0,listY)
   return true
  }
  if(page==='home'){
   if(scrollY>8){window.scrollTo(0,0);return true}
   return false
  }
  const prev=stack.pop()||{page:'home',y:0}
  openPage(prev.page,false)
  window.scrollTo(0,prev.y)
  return true
 }
 window.studyBack=back
 $('goBack').onclick=back
 $('sectionAction').onclick=()=>{
  if(page==='result')openPage('home')
  if(page==='atlas')fullPlate()
  if(page==='library'){
   $('reader').replaceChildren()
   window.scrollTo(0,0)
   $('filter').focus()
  }
 }
 const originalPick=pick,originalRead=read,originalSwitch=switchPage
 pick=(i,example=false)=>{
  originalPick(i,example)
  $('inputError').hidden=true
  openPage('home')
  if(example)submitNow()
 }
 read=i=>{
  listY=page==='library'?scrollY:0
  openPage('library')
  originalRead(i)
  window.reviewLesson?.(i)
  window.scrollTo(0,0)
  $('reader').querySelector('button:not(.gxStar)').onclick=()=>openPage('home')
 }
 chapter=i=>read(i)
 switchPage=(q,go=false)=>{
  originalSwitch(q,false)
  $('inputError').hidden=true
  if(go){
   openPage('result',false)
   listY=0
   originalRead(focusLesson)
   window.scrollTo(0,0)
   $('reader').querySelector('button:not(.gxStar)').onclick=()=>openPage('home')
  }
 }
 submitNow=()=>{
  document.activeElement?.blur()
  calc()
  const error=$('inputError')
  if(!result.firstElementChild){
   if(page!=='home')openPage('home')
   const invalid=[...$('fields').querySelectorAll('input')].find(el=>!el.parentNode.hidden&&(!el.value||!el.validity.valid))
   error.textContent=invalid?(invalid.id==='dt'?'请填写 1901 至 2099 年的日期和时间。':invalid.parentNode.firstChild.textContent+' 请输入 '+invalid.min+' 至 '+invalid.max+' 之间的有效数值。'):result.textContent
   error.hidden=false
   error.scrollIntoView({block:'nearest'})
   return
  }
  error.hidden=true
  openPage('result')
 }
 $('fields').addEventListener('input',()=>{
  $('inputError').hidden=true
  dock[1].querySelector('span').textContent='待计算'
 })
 const refresh=calc
 calc=()=>{refresh();if(result.firstElementChild && window.bindLesson)window.bindLesson();dock[1].querySelector('span').textContent=result.firstElementChild?'结果':'待计算'}
 dock.forEach((btn,i)=>btn.onclick=()=>{
  if(pages[i]===page){window.scrollTo(0,0);return}
  if(i===1){submitNow();return}
  if(i===3)$('reader').replaceChildren()
  openPage(pages[i])
 })
 $('filter').addEventListener('input',()=>$('reader').replaceChildren())
 $('atlasPic').setAttribute('role','button')
 $('atlasPic').setAttribute('tabindex','0')
 $('atlasPic').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fullPlate()}}
 openPage('home')
})()
;(() => {
 const info=JSON.parse($('bookInfo').textContent)
 const modal=$('sheet')
 const controls=modal.firstElementChild
 const bookPages=JSON.parse($('atlasPages').textContent)
 let current=1
 const bar=document.createElement('section')
 bar.id='pageControls'
 bar.innerHTML='<button id="pagePrev">上页</button><select id="jumpBook" aria-label="全书目录"></select><button id="pageNext">下页</button>'
 controls.append(bar)
 const names=new Map(info.toc.map(([,title,n])=>[n,title]))
 const menu=$('jumpBook')
 for(let i=1;i<=info.count;i++)menu.add(new Option(i+' · '+(names.get(i)||'原课索引'),i))
 function show(n){
  current=n
  menu.value=n
  $('fullPic').src='plates/page'+(n-1)+'.webp'
  $('fullPic').alt=menu.selectedOptions[0].text
  $('pagePrev').disabled=n<=1
  $('pageNext').disabled=n>=info.count
  modal.classList.remove('zoomed')
  if(!modal.open)modal.showModal()
  modal.scrollTop=modal.scrollLeft=0
 }
 $('pagePrev').onclick=()=>show(current-1)
 $('pageNext').onclick=()=>show(current+1)
 menu.onchange=()=>show(Number(menu.value))
 fullPlate=()=>show(bookPages[atlasBooks[v][$('atlasMenu').selectedIndex][0]])
 $('atlasPic').onclick=fullPlate
 $('library').insertAdjacentHTML('afterbegin','<div id="bookActions"><button id="bookRead">读全书 · 147 页</button><a href="guanxiang://save/book">保存 PDF</a></div>')
 window.openStudyPage=show
 $('bookRead').onclick=()=>show(current)
})()
;(()=>{
 const probe=document.createElement('span')
 probe.style.cssText='position:fixed;left:-200vw;top:0;font:16px/normal sans-serif;visibility:hidden;white-space:nowrap'
 probe.textContent='观象笔记'
 document.body.append(probe)
 const fit=()=>document.documentElement.classList.toggle('bigType',probe.getBoundingClientRect().width>73)
 fit()
 if(window.ResizeObserver)new ResizeObserver(fit).observe(probe)
})()
