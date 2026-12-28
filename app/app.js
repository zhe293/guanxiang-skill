const $=id=>document.getElementById(id),gan='甲乙丙丁戊己庚辛壬癸',zhi='子丑寅卯辰巳午未申酉戌亥',wx='木火土金水',num=[4,9,2,3,5,7,8,1,6],cir=[1,8,3,4,9,2,7,6],comp='子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬'
let v=0
const grid=a=>'<div class="grid">'+a.map(x=>'<div>'+x+'</div>').join('')+'</div>',sel=(id,name,a,k=0)=>'<label>'+name+'<select id="'+id+'">'+Array.from(a,(x,j)=>'<option '+(j===k?'selected':'')+'>'+x+'</option>').join('')+'</select></label>',val=id=>$(id).selectedIndex,inp=(id,name,x,max)=>'<label>'+name+'<input type=number min=1 max='+max+' id='+id+' value='+x+'></label>',date=x=>'<label class="wide">公历日期与时间<input type=datetime-local min="1901-01-01T00:00" max="2099-12-31T23:59" id=dt value="'+x+'"></label>',hh=k=>sel('hour','时支',zhi,k)
function openVol(i){
 v=i;$('nav').innerHTML=V.map(([n],j)=>'<button class="'+(j===i?'on':'')+'" onclick="pick('+j+')">'+n+'</button>').join('')
 $('heading').textContent=['梅花易数 · 排五卦','阳宅风水 · 定山向','小六壬 · 掌上起课','子平八字 · 四柱十神','奇门遁甲 · 九宫排盘','麻衣神相 · 图上识宫'][i]
 $('fields').innerHTML=[sel('mode','起法',['农历时间','公历换算','报两个数'])+sel('year','年支',zhi,10)+inp('m','农历月',10,12)+inp('day','农历日',10,30)+hh(4)+date('2019-06-18T18:50')+inp('a','卦数一',1,8)+inp('b','卦数二',7,8),sel('face','面向（门外）',comp,12)+inp('len','量尺长度 / 厘米',46.08,99999),sel('mode','输入',['农历','公历换算'])+inp('m','农历月',5,12)+inp('day','农历日',3,30)+hh(2)+date('2019-09-12T16:30')+sel('kind','盘式',['寻物','吉凶','婚姻','房宅','命盘','神煞（隔位）'])+inp('age','课例年龄',11,120),date('2009-08-10T07:30'),date('2017-09-28T20:43')+sel('dun','阴阳遁',['按节气','阳遁','阴遁']),sel('part','选择图上位置',['两眉之间','额角','额头中央','鼻部','前额两侧','眼睛外侧','下颊','眼下','鼻根','双眉'])][i]
 if(i===3)$('fields').insertAdjacentHTML('afterbegin',sel('topic','所问事项',['四柱总览','财星','婚姻 · 男命课例','婚姻 · 女命课例']))
 if(i===0||i===4)$('fields').insertAdjacentHTML('afterbegin',sel('topic','所问事项',i===0?['人事','财运','婚姻','求名','屋舍']:['全盘','婚姻','财运','住宅']))
 if(i===1)$('len').min=0,$('len').step='0.01'
 $('run').textContent=i===5?'一键查图':'一键计算'
 $('hint').innerHTML='<small>'+['原例参考 P8 农历、P22 公历、P7 报数。余数为零时按满数处理（程序约定）。','P36 以入户门向外为向。九区间布局仅展示 P43 子山午向原例。','原例参考 P60 农历、P65 公历。','P84—85 原例。输入出生时间，自动换算，不需输入姓名。','P152—155 原例为阴遁二局。按课例推算，余零按九。中五按寄坤处理，特殊盘请对照 P156—160。','只查传统相书的区域名称，不识别或上传人脸。'][i]+'</small>'
 $('fields').onchange=()=>{visibility();$('result').textContent='输入已变更，点击上方按钮更新。'}
 $('fields').oninput=()=>$('result').textContent='输入已变更，点击上方按钮更新。'
 $('guide').innerHTML=G[i].map(([t,b])=>'<details><summary>'+t+'</summary>'+b.map(([h,s])=>'<p><b>'+h+'</b></p><p>'+s+'</p>').join('')+'</details>').join('')
 $('filter').value='';$('reader').innerHTML='';visibility();list();calc()
}
function visibility(){
 const m=$('mode')?val('mode'):0
 for(let id of ['m','day','hour','year','dt','a','b','age'])if($(id))$(id).parentNode.hidden=id==='dt'?!!$('mode')&&m!==1:id==='age'?val('kind')!==5:['a','b'].includes(id)?m!==2:m!==0
 $('now').hidden=!$('dt')||$('dt').parentNode.hidden
}
function today(){let x=new Date();$('dt').value=new Date(+x-x.getTimezoneOffset()*60000).toISOString().slice(0,16);calc()}
function list(){let q=$('filter').value.trim().toLowerCase();$('list').innerHTML=Object.keys(N).filter(i=>q?('p'+i+N[i][0]+N[i][1]).toLowerCase().includes(q):i>=V[v][1]&&i<=V[v][2]).map(i=>'<button onclick="read('+i+')">P'+i+'　'+N[i][0]+'</button>').join('')||'没有匹配的课程'}
function pic(i,k){return '<img alt="原课板书" src="data:image/jpeg;base64,'+N[i][3][k]+'">'}
function read(i){const [t,b,ss]=N[i];$('reader').innerHTML='<h3>P'+i+'　'+t+'</h3>'+b+ss.map((s,k)=>pic(i,k)+'<a href="https://www.bilibili.com/video/BV1kK4y1Y7n3/?p='+i+'&t='+s+'">▶ 回看原片　'+Math.floor(s/60)+'分'+s%60+'秒</a>').join('')+'<p><button onclick="window.scrollTo(0,0)">返回工具</button></p>';$('reader').scrollIntoView()}
function calc(){
 summary='';let res=$('result'),s='',m,d,h,y,l,p,solar
 try{
 for(let el of document.querySelectorAll('#fields input'))if(!el.parentNode.hidden&&(!el.value||!el.checkValidity()))throw Error('请检查日期或数字范围。')
 if($('dt')&&!$('dt').parentNode.hidden){
 let a=$('dt').value.match(/[0-9]+/g).map(Number);solar=Solar.fromYmdHms(...a.slice(0,5),0);l=solar.getLunar();p=l.getBaZi();m=Math.abs(l.getMonth());d=l.getDay();h=zhi.indexOf(p[3][1])+1;y=zhi.indexOf(l.getYearZhi())+1
 s='农历 '+l.toString()+' '+zhi[h-1]+'时<p>四柱　<b>'+p.join('　')+'</b></p>'
 if(l.getMonth()<0)s+='闰月按同月号计。'
 }else if($('m')){m=+$('m').value;d=+$('day').value;h=val('hour')+1;y=$('year')?val('year')+1:0}
 if([...document.querySelectorAll('#fields select')].some(x=>!x.parentNode.hidden&&x.selectedIndex<0))throw Error('请选择完整的输入项。')
 if(v===0){
 let a=val('mode')===2?+$('a').value:(y+m+d)%8||8,b=val('mode')===2?+$('b').value:(y+m+d+h)%8||8
 if(val('mode')!==2)s+='<p>年支、月、日相加为 '+(y+m+d)+'，加时支后为 '+(y+m+d+h)+'。除八取数得 '+a+'、'+b+'。</p>'
 let u=Math.min(a,b),r=Math.max(a,b),k=(u+r)%6||6,bits=['111','110','101','100','011','010','001','000'],raw=bits[r-1]+bits[u-1],T=k>3?r:u,U=k>3?u:r,idx=x=>bits.indexOf(x)+1,B=idx([...bits[U-1]].map((x,j)=>j===(k-1)%3?1-x:x).join('')),tr=n=>' 乾兑离震巽坎艮坤'[n]+' 金金火木木水土土'[n]
 const rel=n=>['比和，双方五行相同','体生用，主体向外付出','体克用，主体占主动','用克体，主体受到制约','用生体，外部给予支持'][(wx.indexOf(tr(n)[1])-wx.indexOf(tr(T)[1])+5)%5]
 const topic=Math.max(0,val('topic')),scenario=$('topic').value
 const interpretations=[
 ['彼此协调','我方耗力','事情可由我方推动','外部阻力较大','得到外部帮助'],
 ['财势相和','有支出或损耗','小有所得','求财受阻','有进益之象'],
 ['相处和顺','推进较难，付出偏多','能成但进展慢','关系受阻','姻缘易成'],
 ['功名称意','付出较多，未必如愿','可成但较迟','求名遇阻','较易取得认可'],
 ['居住平稳','有耗财之象','居住有利','居住不利','有兴旺之象']]
 const seq=[U,idx(raw.slice(1,4)),idx(raw.slice(2,5)),B]
 const code=n=>(wx.indexOf(tr(n)[1])-wx.indexOf(tr(T)[1])+5)%5
 const sense=n=>interpretations[topic][code(n)]
 const stages=seq.map((n,j)=>'<div class="stage"><b>'+['起初','过程一','过程二','结果'][j]+'</b><span>'+tr(n)+' · '+rel(n).split('，')[0]+'</span><span>'+sense(n)+'</span></div>').join('')
 const seasons=[...new Set(seq.filter(n=>[3,4].includes(code(n))))].map(n=>tr(n)+'（'+(code(n)===4?'生体':'克体')+'）对应农历'+['','九、十','八','五','二','三、四','十一','十二、正','六、七'][n]+'月、'+['','西北','西','南','东','东南','北','东北','西南'][n]+'方')
 explain(scenario+' · 上'+tr(u)+'　下'+tr(r),'第'+k+'爻动　'+tr(U)+'变'+tr(B),'以'+tr(T)+'为体。按'+scenario+'占，起初'+sense(U)+'，中间两步为“'+sense(seq[1])+'”和“'+sense(seq[2])+'”，最后'+sense(B)+'。'+stages+(seasons.length?'<p>应期参照 · P20、22、23<br>'+seasons.join('<br>')+'。这是卦气对应表，不能据此确定发生日期。</p>':''),[12,11,13,15,17][topic])
  s+='<h3>上'+tr(u)+'　下'+tr(r)+'　动第'+k+'爻</h3>按卦序重排。'+u+'＋'+r+'＝'+(u+r)+'，除六取动爻，自下向上数。'
 s+=grid([T,U,B,idx(raw.slice(1,4)),idx(raw.slice(2,5))].map((n,i)=>['体','用','变','下互','上互'][i]+' · '+tr(n)+'<br>'+[...bits[n-1]].reverse().map(x=>x==='1'?'━━━━':'━　━').join('<br>')))
 }else if(v===1){
 let k=val('face'),n=Math.round(+$('len').value*100),r=n%4608
 let lesson=37+Math.floor(((k+13)%24)/4)
 const cm=(r/100).toFixed(2),zone='财病离义官劫害本'[Math.floor(r/576)]
 explain(comp[(k+12)%24]+'山'+comp[k]+'向','鲁班尺 · '+zone+'区第'+(Math.floor(r/144)%4+1)+'小格','背靠入户门向外看，前方是'+comp[k]+'，背后是'+comp[(k+12)%24]+'。输入长度走完'+Math.floor(n/4608)+'整轮，余'+cm+'厘米。'+(k===12?'与 P43 户型同向，图上正南是入口。':'房间位置需要另对照户型。'),lesson)
 s='<h3>'+comp[(k+12)%24]+'山'+comp[k]+'向</h3>向与山相隔十二个山位。<p><button onclick="read('+lesson+')">查对应朝向 · P'+lesson+'</button></p>'+grid(['东南','南','西南','东','中央','西','东北','北','西北'].map((x,j)=>x+(k===12?'\n'+['凶','吉 · 门','平 · 书房','凶','平 · 客厅','吉 · 卫生间','吉 · 卧室','平 · 厨房','凶'][j]:'')))+'鲁班尺每轮 46.08 cm，已满 '+Math.floor(n/4608)+' 轮，余 '+(r/100)+' cm。按左闭右开，落在「'+'财病离义官劫害本'[Math.floor(r/576)]+'」区第 '+(Math.floor(r/144)%4+1)+' 小格。'
 }else if(v===2){
 const a=['大安','留连','速喜','赤口','小吉','空亡'],kind=val('kind'),off=kind===5?1:0,x=(m-1+(off?+$('age').value:0))%6,j=(x+d-1+off)%6,k=(j+h-1+off)%6
 const last=kind===4?(k+h-1)%6:k
 const meaning=kind===0?'按日加时查寻物口诀，'+(j===k?'两者重合，单看主体':a[j]+'加'+a[k])+'，课中意为“'+findText[j][k]+'”。实际寻找请先回想最后使用的位置。':kind===1?['宜静守，先稳住手头的事','事情有拖延，留出等待的时间','有较快进展的意味','留心言语争执','小有进展，循序渐进','事情尚未落实'][k]:kind===2?['平稳安定','进展偏慢','进展较快','容易争执','较为安稳','成事较难'][k]+'。这里只是婚姻盘的传统说法。':kind===3?['家宅安定','家中多杂事','居住顺遂','家中易有口舌','相对安稳','课中视为不利'][k]+'。实际居住条件要看房屋本身。':kind===4?'主体是'+a[k]+'，从这里再数一次时辰，得到命局'+a[last]+'。主体和命局分两栏看。':'这盘从年龄落点的下一位起月，每轮先移一格，最终时辰落在'+a[k]+'。只解读计数，不推断身体状况。'
 explain((kind===4?'命局':'主体')+' · '+a[last],'月 '+a[x]+'　日 '+a[j]+'　时 '+a[k],meaning,[61,57,62,63,65,69][kind])
 s+=(off?'年龄落 '+a[(+$('age').value-1)%6]+'，每轮移一位再起。':'停在上一轮落点，直接从这里起初一或子时。')+grid(['月 · 辅助\n'+a[x],'日 · 客体\n'+a[j],'时 · 主体\n'+a[k]])+(kind===4?'再起一次时辰，命局为 '+a[(k+h-1)%6]:kind===0?'日加时　'+(j===k?'重合，取主体 '+a[k]:a[j]+'加'+a[k]):'末位为 '+a[k])
 }else if(v===3){
 let g=gan.indexOf(p[2][0])
 const relation=x=>{let a=gan.indexOf(x[0]);return [['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']][((a>>1)-(g>>1)+5)%5][(a^g)&1]}
 const hidden=['癸','己癸辛','甲丙戊','乙','戊乙癸','丙戊庚','丁己','己丁乙','庚壬戊','辛','戊辛丁','壬甲']
 const targets=[[],['正财','偏财'],['正财','偏财'],['正官']][val('topic')]
 const hits=p.flatMap((x,i)=>[...(i===2?'':x[0]),...hidden[zhi.indexOf(x[1])]].map((c,j)=>targets.includes(relation(c))?'年月日时'[i]+'柱'+(i===2||j?'藏':'明')+c+'为'+relation(c):null).filter(Boolean))
 const summaryText=targets.length?'按课中关系取'+targets.join('、')+'。'+(hits.length?hits.join('；'):'原局明干与藏干未见对应项')+'。这是十神位置，不表示实际财富或关系结果。':'第三柱的'+gan[g]+'代表“我”。年干为'+relation(p[0])+'，月干为'+relation(p[1])+'，时干为'+relation(p[3])+'。'
 explain(p.join('　'),'日主 · '+gan[g]+(g%2?'阴':'阳')+wx[g>>1],summaryText,[86,90,95,95][val('topic')])
 s+='<h3>四柱与藏干 · P101</h3>'+p.map((x,i)=>'<div class="stage"><b>'+'年月日时'[i]+'柱</b><span>'+x+'</span><span>'+[...hidden[zhi.indexOf(x[1])]].map(c=>c+' · '+relation(c)).join('，')+'</span></div>').join('')
 s+='日主为 '+gan[g]+wx[g>>1]+'，比较各柱天干与日干的五行方向、阴阳。'+p.map((x,j)=>{let a=gan.indexOf(x[0]),k=((a>>1)-(g>>1)+5)%5;return '<p>'+'年月日时'[j]+'柱　'+x+'　'+(j===2?'日主':['同我','我生','我克','克我','生我'][k]+' · '+[['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']][k][(a^g)&1])+'</p>'}).join('')
 }else if(v===4)s+=qimen(l,p,y+m+d+h)
 else{let i=114+val('part');explain(N[i][0],$('part').value+' · P'+i,N[i][1],i);summary+=pic(i,1);s='<h3>'+N[i][0]+' · P'+i+'</h3>'+N[i][1]+pic(i,1)}
 res.innerHTML=quick?summary+(v===5?'':'<section class="full"><h3>完整结果</h3>'+s.replace('onclick="read(', 'onclick="switchPage(false);read(')+'</section>'):s+'<p><button onclick="read('+focusLesson+')">对照本题原课 · P'+focusLesson+'</button></p>'
 }catch(e){res.textContent='未能计算。'+e.message}
}
function qimen(l,p,total){
 const jt=l.getPrevJieQi().getName(),dir=val('dun')===1?1:val('dun')===2?-1:'夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪'.split(' ').includes(jt)?-1:1
 const seq='戊己庚辛壬癸丁丙乙',start=total%9||9,move=(c,k)=>(c-1+dir*k+90)%9+1,earth=[],sky=[],star=[],door=[],god=[],dark=[],turn=(c,k)=>cir[(cir.indexOf(c)+k+80)%8],pos=x=>x===5?2:x
 ;[...seq].forEach((g,k)=>earth[move(start,k)]=g)
 const a=gan.indexOf(p[3][0]),b=zhi.indexOf(p[3][1]),head=(b-a+12)%12,hide=seq[(12-head)%12/2],from=earth.indexOf(hide),tg=a?gan[a]:hide,to=pos(earth.indexOf(tg)),dest=pos(move(from,a)),src=pos(from)
 const empty=[(head+10)%12,(head+11)%12],home=[1,8,8,3,4,4,9,2,2,7,6,6],horse=[2,11,8,5][b%4],ds=earth[dest]===tg?5:dest
 for(let k=0;k<8;k++){
 let u=turn(src,k),r=turn(to,k);sky[r]=earth[u]+(u===2?earth[5]:'');star[r]=' 蓬芮冲辅禽心柱任英'[u]+(u===2?'禽':'');door[turn(dest,k)]=' 休死伤杜 开惊生景'[u];god[turn(to,dir*k)]=['值符','腾蛇','太阴','六合','白虎','玄武','九地','九天'][k]
 }
 for(let k=0;k<9;k++)dark[move(ds,k)]=seq[(seq.indexOf(tg)+k)%9]
 const el=' 水土木木土金金土火'

 const topic=Math.max(0,val('topic')), palace=n=>' 坎坤震巽中乾兑艮离'[n]+n+'宫'
 function locate(pillar){
  const [g,z]=pillar
  const key=g==='甲'?seq[(12-zhi.indexOf(z))%12/2]:g
  return cir.find(n=>sky[n].includes(key))
 }
 const day=locate(p[2]),pair='己庚辛壬癸甲乙丙丁戊'[gan.indexOf(p[2][0])]
 const targets=[
 [['值使',dest],['值符',to]],
 [['本人 · '+p[2][0],day],['五合 · '+pair,locate(pair==='甲'?('甲'+zhi[head]):pair)]],
 [['本人 · '+p[2][0],day]],
 [['主卧 · '+p[0][0],locate(p[0])],['大门',dest],['灶 · 丙',locate('丙')],['水 · 壬',locate('壬')],['卫生间 · 癸',locate('癸')]]
 ][topic]
 const examine=([label,n])=>{
 const flags=[],element={开:'金',惊:'金',休:'水',生:'土',死:'土',伤:'木',杜:'木',景:'火'}[door[n]]
 if((wx.indexOf(el[n])-wx.indexOf(element)+5)%5===2)flags.push('门迫')
 if(empty.some(x=>home[x]===n))flags.push('旬空')
 for(const g of sky[n]){
 if(({戊:3,己:2,庚:8,辛:9,壬:4,癸:4})[g]===n)flags.push(g+'击刑')
 if(({2:'甲癸',4:'壬辛',6:'乙丙戊',8:'丁己庚'})[n]?.includes(g))flags.push(g+'入墓')
 }
 return '<div class="stage"><b>'+label+'</b><span>'+palace(n)+' · '+door[n]+'门</span><span>'+god[n]+' / 天'+star[n]+' / 天'+sky[n]+'地'+earth[n]+'<br>'+(flags.join('、')||'四害未见')+'</span></div>'
 }
 const context=['先看值使门与值符星的落点。','日干代表本人，按天干五合找配对的另一干。'+(pair==='甲'?'甲按时旬所遁之干代查。':''),'按原例取日干所在宫。先读四害，再以神看整体、星看人物、门看事件。','按主卧、大门、厨房水火与卫生间分别取宫。这里是盘中取象，不代表实际户型。'][topic]
 explain((dir===1?'阳':'阴')+'遁'+start+'局 · 甲'+zhi[head]+'旬','天'+' 蓬芮冲辅禽心柱任英'[from]+'星在'+to+'宫　'+door[dest]+'门在'+dest+'宫',context+targets.map(examine).join('')+'<p>旬空 '+empty.map(x=>zhi[x]).join('')+' · 驿马 '+zhi[horse]+'。四害按 P162—164 的门、天盘干和空支检查。</p>',[162,165,166,167][topic])
  return '<h3>'+(dir===1?'阳':'阴')+'遁'+start+'局　甲'+zhi[head]+'遁'+hide+'</h3>年支、月、日、时支合计 '+total+'，除九取局。最近节气为'+jt+'。<p>旬空 '+empty.map(x=>zhi[x]).join('')+'，驿马 '+zhi[horse]+'。值符天'+' 蓬芮冲辅禽心柱任英'[from]+'落'+to+'宫，值使'+door[dest]+'门落'+dest+'宫。</p>'+grid(num.map(n=>'<b>'+n+'宫 '+(god[n]||'中五')+'</b>\n'+(n===5?'寄坤':star[n]+' · '+door[n]+'门')+'\n天'+(sky[n]||'—')+' 地'+earth[n]+'\n暗'+dark[n]+(empty.some(x=>home[x]===n)?' ○':'')+(home[horse]===n?' 马':'')))+'○ 为旬空。暗干起于 '+ds+' 宫。天、地、暗分别指天盘干、地盘干和暗干。'
}
let quick=true,summary='',saved={},focusLesson=8
try{quick=localStorage.getItem('displayMode')!=='learn'}catch{}
const findText=[
['多在家里','往西北找','当日可见','不易找回','未出家门','踪迹难寻'],
['藏在家中','南方，位置在变','三天内有线索','难寻','往东南找','暂无线索'],
['仍在家中','去向未定','偏南方','往正北找','在家里','不久可见'],
['往东北找','难寻','很快有着落','往西尽早找','位置不明','难寻'],
['可能自己出现','往西南找','院内或小区内','难寻','西南方','往正东找'],
['可能是反复忘放','难寻','在家里','可能已走远','回家里找','踪迹难寻']]
function explain(t,sub,body,i){
 focusLesson=i
 summary='<section class="answer"><small>本次结果　/　'+V[v][0]+'</small><h2>'+t+'</h2><strong>'+sub+'</strong><div class="interp"><b>自动解读</b><p>'+body+'</p><small>依据原课 P'+i+' 整理 · 民俗参考</small></div><button onclick="switchPage(false,true)">查看推导与原课　→</button></section>'
}
function remember(){
 saved[v]=Object.fromEntries([...document.querySelectorAll('#fields input,#fields select')].map(x=>[x.id,x.value]))
}
function clockValue(){let x=new Date();return new Date(+x-x.getTimezoneOffset()*6e4).toISOString().slice(0,16)}
function pick(i,example=false){
 remember();openVol(i)
 if(!example){
 if(saved[i]){for(let [key,x] of Object.entries(saved[i]))$(key).value=x}
 else if(quick){
 if(i===2)$('kind').selectedIndex=1
 if(i===0||i===2)$('mode').selectedIndex=1
 if([0,2,4].includes(i))$('dt').value=clockValue()
 if(i===3)$('dt').value=''
 }
 }
 visibility();paint()
 if(i===3&&!$('dt').value)$('result').textContent='请选择出生日期与时间。'
 else if(quick&&!example)$('result').innerHTML=''
 else calc()
}
function paint(){
 document.body.className=quick?'quick':'learn'
 $('simple').setAttribute('aria-pressed',String(quick));$('teach').setAttribute('aria-pressed',String(!quick))
 $('run').textContent=quick?(v===5?'一键查图':'一键出结果'):(v===5?'查看原图':'展开演算')
 $('modeTitle').textContent=quick?'速查  /  0'+(v+1):'研习  /  0'+(v+1)
 $('guide').querySelector('details').open=!quick
}
function switchPage(q,go=false){
 quick=q;try{localStorage.setItem('displayMode',q?'quick':'learn')}catch{}
 paint();visibility()
 if(v===3&&!$('dt').value)$('result').textContent='请选择出生日期与时间。'
 else calc()
 if(go){read(focusLesson);$('result').scrollIntoView({block:'start'})}else window.scrollTo(0,0)
}
function submitNow(){calc();if(quick&&$('result').firstElementChild)$('result').scrollIntoView({block:'start',behavior:'smooth'})}
function start(){openVol(0);if(quick){$('mode').selectedIndex=1;$('dt').value=clockValue();visibility();$('result').innerHTML=''}paint()}
start()
window.addEventListener("keydown",e=>{
 if(e.altKey&&!e.ctrlKey&&!e.shiftKey&&["1","2"].includes(e.key)){
  e.preventDefault();switchPage(e.key==="1")
 }
})


