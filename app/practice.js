// Android-only guided work. Values come from the same calculation as the result screen.
;(()=>{
 let data,steps=[],pos=0,quiz=false,solved=false,timer,playing=false,replaying=false
 window.studyCapture=values=>{data=values}
 const names=' 乾兑离震巽坎艮坤'
 const tr=n=>names[n]+' 金金火木木水土土'[n]
 const cell=(a,hot=false,i=0)=>'<b class="'+(hot?'lit':'')+'" style="--i:'+i+'">'+a+'</b>'
 function board(a,hot,cols=3){
  return '<div class="tileBoard" style="--cols:'+cols+'">'+a.map((x,i)=>cell(x,i===hot,i)).join('')+'</div>'
 }
 const formula=(...parts)=>'<div class="mathLine">'+parts.map((x,i)=>cell(x,i===parts.length-1,i)).join('')+'</div>'
 function hex(raw,highlight,title){
  return '<div class="hex"><strong>'+title+'</strong>'+[...raw].map((x,i)=>
   '<div class="'+(highlight.includes(i+1)?'target':'')+'" style="--i:'+i+'"><small>'+(i+1)+'</small><i class="'+(x==='0'?'broken':'')+'"></i></div>').reverse().join('')+'</div>'
 }
 function make(){
  const out=[]
  const add=(title,art,detail,question,answer,hint,page,lesson)=>out.push({title,art,detail,question,answer:String(answer),hint,page,lesson})
  if(v===0){
   const {a,b,u,r,k,bits,raw,T,U,B,y,m,d,h,mode,weather}=data
   const sum=u+r,first=y+m+d
   const changed=[...raw].map((x,i)=>i===k-1?String(1-x):x).join('')
   const lo=bits.indexOf(raw.slice(1,4))+1,hi=bits.indexOf(raw.slice(2,5))+1
   const given=mode===2?'报数 '+a+' 和 '+b:'年支序数 '+y+'，农历 '+m+' 月 '+d+' 日，时支序数 '+h
   if(mode!==2){
    add('取两个卦数',formula(first+' ÷ 8 → '+a,(first+h)+' ÷ 8 → '+b),given+'。年、月、日相加得 '+first+'，再加时得 '+(first+h)+'。分别除以八取余，余零取八。',given+'。年、月、日相加除八，第一个卦数是多少？',a,'先不加时支。整除时填 8。',15,8)
   }
   add('排出本卦',hex(raw,[],'上'+names[u]+' · 下'+names[r]),'按本课卦序，小数在上，大数在下。下三爻从底部起编号 1、2、3，上三爻接着排 4、5、6。','卦数为 '+a+' 和 '+b+'。上卦序号填几？',u,'比较两数，序号靠前的放在上面。',8,7)
   add('除六取动爻',formula(u+' + '+r,sum+' ÷ 6','余 '+sum%6),'两卦数相加得 '+sum+'，除以六，商 '+Math.floor(sum/6)+'，余 '+sum%6+'。'+(sum%6?'余数就是动爻的编号。':'整除时已经走完六爻，取第六爻。'),u+' 加 '+r+' 后除以六，第几爻动？',k,'先相加再除六。余数为零时取最上面一爻。',8,7)
   add('从初爻向上数',hex(raw,[k],'第 '+k+' 爻'),(k>3?'第四到六爻属于上卦。':'第一到三爻属于下卦。')+'第 '+k+' 爻是'+(raw[k-1]==='1'?'阳爻，画成一整条。':'阴爻，画成两段。'),'从下往上数，第 '+k+' 爻在上卦还是下卦？填上或下。',k>3?'上':'下','把六爻从中间分成两组，各三爻。',8,7)
   add('只变这一爻',hex(raw,[k],'本卦')+'<em>→</em>'+hex(changed,[k],'变卦'),tr(U)+'的第 '+((k-1)%3+1)+' 画'+(raw[k-1]==='1'?'从阳变阴，实线断开。':'从阴变阳，两段接成一条。')+'其余五爻不动，'+names[U]+'变'+names[B]+'。','第 '+k+' 爻原来是'+(raw[k-1]==='1'?'阳':'阴')+'爻。变后填阴还是阳？',raw[k-1]==='1'?'阴':'阳','动爻只在阴和阳之间切换。',8,7)
   add('从本卦取互卦',hex(raw,[2,3,4],'下互 · '+names[lo])+hex(raw,[3,4,5],'上互 · '+names[hi]),'回到本卦，从下往上取 2、3、4 得'+names[lo]+'，取 3、4、5 得'+names[hi]+'。第三、四爻用了两次。','下互从第二爻起，连续取三爻。最后取到第几爻？',4,'把起点也算进去。',9,9)
   if(weather){
    const five=[u,r,lo,hi,B]
    add('天时按次数取象',board(five.map(tr),-1,5),'天时把上下卦、两互卦和变出的单卦放在一起计数，不分体用。','天时取象合计看几个单卦？',5,'本卦两个，互卦两个，变化后只加改变的那个。',10,10)
   }else{
    add('分清体和用',formula('体 · '+tr(T),'用 · '+tr(U),'变 · '+tr(B)),'动爻所在的是用卦，另一卦为体。体是'+tr(T)+'，用是'+tr(U)+'，用变为'+tr(B)+'。回到结果页按所问事项解读。','动爻在'+(k>3?'上':'下')+'卦。体卦在上还是下？',k>3?'下':'上','体卦保持不变，找没有动爻的那一组。',8,7)
   }
  }else if(v===1){
   const {k,n,r,zone,mark,comp,sectors}=data
   const back=comp[(k+12)%24], len=(n/100).toFixed(2)
   add('沿直径找坐山',formula(back+'山','相隔 12 格',comp[k]+'向'),'面朝'+comp[k]+'，身后为'+back+'。先写坐山，再写朝向，合起来是'+back+'山'+comp[k]+'向。','二十四山围成一圈。从向转到正对面的山，要移几格？',12,'半圈恰好是全圈的一半。',28,36)
   const dirs=['东南','南','西南','东','中央','西','东北','北','西北']
   const rooms=['','门','书房','','客厅','卫生间','卧室','厨房','']
   const entry=sectors.entry,choices=sectors.candidates
   function plot(show,selected){
    return '<div class="palaces">'+dirs.map((d,i)=>{
     const label=show?sectors.cells[i]+(k===12&&rooms[i]?' · '+rooms[i]:d===entry?' · 门':''):'第 '+num[i]+' 宫'
     return '<div class="'+(selected.includes(d)?'marked':'')+'">'+d+'<small>'+label.replace(' · ','<span> · </span><bdi>')+(label.includes(' · ')?'</bdi>':'')+'</small></div>'
    }).join('')+'</div>'
   }
   add('在九宫中找门向',plot(false,[entry]),'图上南下北、左东右西。'+comp[k]+'向归到'+entry+'方，对应洛书第 '+num[dirs.indexOf(entry)]+' 宫。课例先按朝向标门，实际门位须对照户型。',back+'山'+comp[k]+'向。上南下北，点选朝向所在的一格。',entry,'北为壬子癸，东北为丑艮寅，东为甲卯乙，东南为辰巽巳，南为丙午丁，西南为未坤申，西为庚酉辛，西北为戌乾亥。',29,43)
   out[out.length-1].mapLabels=dirs.map((d,i)=>[d,'第 '+num[i]+' 宫'])
   add('筛选房间可对照的区域',plot(true,choices),'课例先排除门所在的'+entry+'方，再去掉标凶的区域。框内剩下'+choices.join('、')+'。'+(k===12?'房名取自 P43 原图。':'房间位置要另看户型。'),'按课例排除门所在格和所有凶位。点选全部剩余格，再核对。',choices.join('、'),'门所在格即使标吉也要排除。其他位置中，吉和平都要选。',29,43)
   out[out.length-1].mapLabels=dirs.map((d,i)=>[d,sectors.cells[i]+(d===entry?' · 门':'')])
   add('扣掉完整轮数',formula(len,'减 '+Math.floor(n/4608)+' 轮',(r/100).toFixed(2)+' cm'),'一轮 46.08 厘米。'+len+' 减去 '+Math.floor(n/4608)+' × 46.08，余 '+(r/100).toFixed(2)+' 厘米。','测得 '+len+' 厘米，能放下几整轮 46.08 厘米？',Math.floor(n/4608),'只取商的整数部分。',31,50)
   add('定位区和小格',board([...'财病离义官劫害本'],Math.floor(r/576),4),'每区 5.76 厘米，每小格 1.44 厘米。余量落在'+zone+'区第 '+(Math.floor(r/144)%4+1)+' 小格，名为'+mark+'。','余量 '+(r/100).toFixed(2)+' 厘米，每区 5.76 厘米。落在第几区？',Math.floor(r/576)+1,'除以区长，取整数部分再加一，边界归下一区。',31,50)
  }else if(v===2){
   const {a,kind,off,x,j,k,last,m,d,h,age}=data
   const walk=(title,start,count,final,first,lesson)=>{
    const seq=Array.from({length:count},(_,i)=>a[(start+i)%6])
    const trail=seq.length>7?seq.slice(0,3).join(' → ')+' → … → '+seq.slice(-3).join(' → '):seq.join(' → ')
    add(title,board([1,2,3,0,5,4].map(i=>(i+1)+' '+a[i]),[1,2,3,0,5,4].indexOf(final)),first+'从'+a[start]+'起，'+trail+'。',first+'从'+a[start]+'算第一位，顺数 '+count+' 位，落在哪一位？填序号。',final+1,'大安1、留连2、速喜3、赤口4、小吉5、空亡6，过六回一。',lesson>=65?49:48,lesson)
   }
   if(off)walk('先定年龄',0,age,(age-1)%6,'隔位盘，'+age+' 岁。',69)
   walk('月落辅助',off?age%6:0,m,x,m+' 月。'+(off?'年龄落点先移一位。':''),off?69:60)
   walk('月上起日',(x+off)%6,d,j,'第 '+d+' 日。'+(off?'月位先往前移一格。':'月位算初一。'),off?69:60)
   walk('日上起时',(j+off)%6,h,k,zhi[h-1]+'时。'+(off?'日位先移一格起子时。':'日位起子时。'),off?69:60)
   if(kind===4)walk('再数一轮定命局',k,h,last,'主体重新起子时。',65)
  }else if(v===3){
   const {p,hidden,relation}=data
   const stem=p[2][0],month=p[1][1],inside=hidden[zhi.indexOf(month)]
   const columns=i=>board(p.map((x,j)=>'年月日时'[j]+'柱<br>'+x[0]+'<br>'+x[1]),i,4)
   add('先认日主',columns(2),'四柱从左向右排年、月、日、时。日柱是'+p[2]+'，上方的'+stem+'是日主。','四柱为 '+p.join('、')+'。日主是哪个字？',stem,'第三列最上面的天干。',71,84)
   add('月支查藏干',columns(1),'月柱'+p[1]+'，月支'+month+'中藏'+[...inside].join('、')+'。','月柱是 '+p[1]+'，查藏干要用哪个字？',month,'查地支，取月柱下方的字。',74,90)
   add('逐个读十神',formula(...[...inside].map(x=>x+' · '+relation(x))),'以'+stem+'为我，分别看与各藏干的生克及阴阳。月干'+p[1][0]+'单独看，为'+relation(p[1][0])+'。','月支藏'+[...inside].join('、')+'，一共要查几次关系？',inside.length,'每个藏干分别与日主比较一次。',74,90)
  }else if(v===4){
   const {start,dir,total,seq,earth,from,src,to,tg,hide,head}=data
   const map=(hot,limit=9)=>board(num.map(n=>n+' '+(((n-start)*dir+9)%9<limit?earth[n]:'·')),num.indexOf(hot))
   add('先定局数',map(start,1),'合计 '+total+'，除九余 '+total%9+'，余零按九。'+(dir===1?'阳遁顺排':'阴遁逆排')+'，先把戊放到'+start+'宫。','年、月、日、时数合计 '+total+'，除九定局，戊落几宫？',start,'余数就是局数，整除取九。',105,152)
   const next=earth.indexOf(seq[1])
   add('依次排地盘',map(next),'按'+seq+'排列。'+(dir===1?'宫号加一，九回一。':'宫号减一，一回九。')+'第二个字己在'+next+'宫。','戊在'+start+'宫，'+(dir===1?'阳遁顺排':'阴遁逆排')+'，己在几宫？',next,'按宫号走一步，不沿外圈走。',105,152)
   add('旬首找起宫',map(from),'甲'+zhi[head]+'旬遁'+hide+'，在'+from+'宫。'+(from===5?'中五寄坤二。':'原位起星。'),'地盘按 1 到 9 宫依次为 '+earth.slice(1).join('')+'。'+hide+'在几宫？',from,'从左到右数，首字是一宫。',106,153)
   add('时干找落宫',map(to),'从 '+src+' 宫转到 '+to+' 宫。按时干或甲所遁之干查'+tg+'，中五寄二。','按宫号顺序 '+earth.slice(1).join('')+' 查'+tg+'，中五寄二。转星到几宫？',to,'先查原宫，只有五宫改取二宫。',106,153)
  }else{
   const {position,i}=data
   const names=['命宫','迁移宫','官禄宫','财帛宫','福德宫','夫妻宫','交友宫','子女宫','疾厄宫','兄弟宫']
   const key=i-114,other=[9,2,0,8,1,7,3,5,0,7][key]
   const parts=Array.from($('part').options,x=>x.text)
   for(const idx of [key,other]){
    add(idx===key?'定位所选区域':'换一处辨认',formula(parts[idx],names[idx]),'本课把'+parts[idx]+'标作'+names[idx]+'。对比'+parts[idx===key?other:key]+'，注意两处的位置和范围。',parts[idx]+'对应哪个宫名？',names[idx],'候选为'+[names[key],names[other],'田宅宫'].sort().join('、')+'。',141,114+idx)
   }
  }
  return out
 }
 const modal=document.createElement('dialog')
 modal.id='walk'
 modal.innerHTML='<header><b id="walkTitle"></b><button id="exitWalk" aria-label="关闭">×</button></header><div id="walkContent"><div id="walkIndex"></div><h2 id="walkTopic"></h2><div id="walkArt"></div><p id="walkText"></p><div id="mapPick" class="palaces"></div><form id="walkForm"><input id="walkInput" autocomplete="off" placeholder="填入答案" aria-label="我的答案"><button>核对</button></form><div id="walkFeedback" aria-live="polite"></div><div id="walkTools"><button id="walkPage"></button><button id="walkLesson"></button><button id="walkHint">看提示</button></div><div id="walkNav"><button id="walkPrev">上一步</button><button id="walkPlay">自动演示</button><button id="walkNext">下一步</button></div></div>'
 document.body.append(modal)
 const stop=()=>{clearTimeout(timer);playing=false;$('walkPlay').textContent='自动演示'}
 function render(){
  const s=steps[pos],ask=quiz&&!solved
  $('walkTitle').textContent=(replaying?'复习课例':quiz?'自己试一次':'本次推演')+'　/　'+V[v][0]
  $('walkIndex').textContent='第 '+(pos+1)+' 步　/　共 '+steps.length+' 步'
  window.reviewStep?.(s,pos,quiz,solved)
  if(solved)window.trained?.(v,s.title)
  $('walkTopic').textContent=s.title
  $('walkArt').hidden=ask
  $('walkArt').innerHTML=ask?'':s.art
  $('walkText').textContent=ask?s.question:s.detail
  $('walkForm').hidden=!ask
  const map=$('mapPick')
  map.hidden=!(ask&&s.mapLabels)
  map.replaceChildren()
  $('walkInput').hidden=!map.hidden
  $('walkForm').classList.toggle('mapSubmit',!map.hidden)
  if(!map.hidden)for(const [dir,desc] of s.mapLabels){
   const b=document.createElement('button')
   b.innerHTML=dir+'<small>'+desc+'</small>'
   b.dataset.dir=dir
   b.setAttribute('aria-pressed','false')
   b.onclick=()=>{
    const on=b.getAttribute('aria-pressed')==='true'
    if(!s.answer.includes('、'))for(const t of map.children)t.setAttribute('aria-pressed','false')
    b.setAttribute('aria-pressed',String(!on))
    $('walkInput').value=[...map.querySelectorAll('[aria-pressed=true]')].map(x=>x.dataset.dir).join('、')
    $('walkFeedback').textContent=''
   }
   map.append(b)
  }
  $('walkInput').value=''
  $('walkInput').inputMode=/^\d+$/.test(s.answer)?'numeric':'text'
  $('walkFeedback').textContent=solved?'答对了 · '+s.answer:''
  $('walkPage').textContent='教材 '+s.page+' 页'
  $('walkLesson').textContent='原课 P'+s.lesson
  $('walkPage').hidden=$('walkLesson').hidden=ask
  $('walkHint').hidden=!ask
  $('walkPrev').disabled=pos===0
  $('walkPlay').hidden=quiz
  $('walkNext').disabled=ask
  $('walkNext').textContent=pos===steps.length-1?'看结果':'下一步'
  modal.scrollTop=0
 }
 function open(tryIt,start=0,replay=false){
  replaying=replay
  stop()
  steps=make();pos=start;quiz=tryIt;solved=false
  render();modal.showModal()
 }
 function advance(){
  if(pos===steps.length-1){stop();modal.close();submitNow();return}
  pos++;solved=false;render()
 }
 $('walkNext').onclick=()=>{stop();advance()}
 $('walkPrev').onclick=()=>{stop();if(pos>0)pos--;solved=false;render()}
 $('walkPlay').onclick=()=>{
  if(playing){stop();return}
  if(pos===steps.length-1){pos=0;render()}
  playing=true;$('walkPlay').textContent='暂停'
  const tick=()=>{if(!modal.open||pos===steps.length-1){stop();return}
   advance()
   if(pos===steps.length-1)stop()
   else timer=setTimeout(tick,3600)}
  timer=setTimeout(tick,3600)
 }
 $('walkForm').onsubmit=e=>{
  e.preventDefault()
  const s=steps[pos],val=$('walkInput').value.trim().normalize('NFKC')
  if(s.mapLabels&&val!==s.answer){
   if(val)window.reviewMiss?.(s,pos)
   const wrong=val.split('、').find(x=>!s.answer.split('、').includes(x))
   $('walkFeedback').textContent=!val?'请先点选方格。':!s.answer.includes('、')?s.hint:wrong?wrong+'格'+(wrong===data.sectors.entry?'是门所在的位置。':'标为凶，需要排除。'):'已选的方位都对，还有遗漏。'
   return
  }
  if(val===s.answer||(/^\d+$/.test(s.answer)&&/^\d+$/.test(val)&&Number(val)===Number(s.answer))){
   solved=true;document.activeElement.blur();render()
  }else {if(val)window.reviewMiss?.(s,pos);$('walkFeedback').textContent=val?'再试一次。'+s.hint:'先写下你的答案。'}
 }
 $('walkHint').onclick=()=>$('walkFeedback').textContent=steps[pos].hint
 $('exitWalk').onclick=()=>modal.close()
 modal.onclose=stop
 $('walkPage').onclick=()=>{stop();openStudyPage(steps[pos].page)}
 $('walkLesson').onclick=()=>{modal.close();read(steps[pos].lesson)}
 const entry=document.createElement('div')
 entry.id='lessonActions'
 entry.innerHTML='<button id="demoNow">逐步演示</button><button id="testNow">自己试一次</button>'
 document.querySelector('.panel').append(entry)
 function launch(tryIt){
  calc()
  if(!$('result').firstElementChild){submitNow();return}
  $('inputError').hidden=true
  open(tryIt)
 }
 window.resumeWalk=(title,quiz,index,lesson)=>{
  const all=make(),i=all.findIndex(s=>s.title===title)
  if(i<0&&all[index]?.lesson!==lesson)return false
  open(quiz,i<0?index:i,true)
  return true
 }
 $('testNow').onclick=()=>launch(true)
 $('demoNow').onclick=()=>launch(false)
 window.bindLesson=()=>{
  const btn=document.createElement('button')
  btn.id='resultWalk'
  btn.textContent='看本次推演　→'
  btn.onclick=()=>open(false)
  const result=$('result'),head=result.querySelector('.answer h2')
  const actions=document.createElement('div')
  actions.id='walkActions'
  const test=document.createElement('button')
  test.textContent='自己试一次'
  test.onclick=()=>open(true)
  btn.textContent='看怎么算'
  actions.append(btn,test)
  if(head){
   const sub=head.nextElementSibling
   if(v===0&&sub&&sub.textContent.includes('爻动')){
    const jump=document.createElement('button')
    jump.id='jumpLine'
    jump.textContent=sub.textContent+'　→'
    jump.onclick=()=>open(false,data.mode===2?1:2)
    sub.replaceWith(jump)
    jump.after(actions)
   }else sub.after(actions)
  }else result.prepend(actions)
  const mast=document.createElement('div')
  mast.className='resultMast'
  const dial=document.querySelector('aside .dial').cloneNode(true)
  dial.setAttribute('aria-hidden','true')
  dial.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'))
  mast.append(dial)
  if(head){
   const answer=head.parentElement
   const sub=head.nextElementSibling
   mast.append(answer.firstElementChild,head)
   if(sub?.tagName==='STRONG'||sub?.id==='jumpLine')mast.append(sub)
   answer.prepend(mast)
  }else{
   const tag=document.createElement('small'),name=document.createElement('h2')
   tag.textContent='教学模式　/　演算与原课'
   name.textContent=V[v][0]
   mast.append(tag,name);result.prepend(mast)
  }
  if(v===1){
   const shortcut=document.createElement('button')
   shortcut.id='houseTry'
   shortcut.textContent='九宫点选练习　→'
   shortcut.onclick=()=>open(true,1)
   actions.before(shortcut)
  }
 }
})()
