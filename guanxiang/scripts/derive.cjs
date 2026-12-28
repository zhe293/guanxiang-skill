const {Solar,Lunar}=require('./lunar.js')
const gan='甲乙丙丁戊己庚辛壬癸',zhi='子丑寅卯辰巳午未申酉戌亥',wx='木火土金水',num=[4,9,2,3,5,7,8,1,6],cir=[1,8,3,4,9,2,7,6],comp='子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬'
const grid=a=>a.join('<br>'), clean=s=>s.replace(/<button.*?<\/button>/g,'').replace(/<[^>]*>/g,' ').replace(/ +/g,' ').trim()
function compute(v,solar,opts={}){
 let l=solar?.getLunar(),p=l?.getBaZi(),m=Math.abs(l?.getMonth()),d=l?.getDay(),h=p?zhi.indexOf(p[3][1])+1:0,y=l?zhi.indexOf(l.getYearZhi())+1:0,s='',answer
 const val=k=>opts[k]??(k==='mode'?1:0)
 const explain=(result,detail,reading,lesson)=>{answer={result,detail,reading:clean(reading),lesson}}
 let facts
 if(v===0){
 let a=val('mode')===2?+opts.a:(y+m+d)%8||8,b=val('mode')===2?+opts.b:(y+m+d+h)%8||8
 if(val('mode')!==2)s+='<p>年支、月、日相加为 '+(y+m+d)+'，加时支后为 '+(y+m+d+h)+'。除八取数得 '+a+'、'+b+'。</p>'
 let u=Math.min(a,b),r=Math.max(a,b),k=(u+r)%6||6,bits=['111','110','101','100','011','010','001','000'],raw=bits[r-1]+bits[u-1],T=k>3?r:u,U=k>3?u:r,idx=x=>bits.indexOf(x)+1,B=idx([...bits[U-1]].map((x,j)=>j===(k-1)%3?1-x:x).join('')),tr=n=>' 乾兑离震巽坎艮坤'[n]+' 金金火木木水土土'[n]
 const rel=n=>['比和，双方五行相同','体生用，主体向外付出','体克用，主体占主动','用克体，主体受到制约','用生体，外部给予支持'][(wx.indexOf(tr(n)[1])-wx.indexOf(tr(T)[1])+5)%5]
 const topic=Math.max(0,val('topic')),scenario=['人事','财运','婚姻','求名','屋舍','家宅','坟墓','天气','房宅全过程'][topic]
 const interpretations=[
 ['彼此协调','我方耗力','事情可由我方推动','外部阻力较大','得到外部帮助'],
 ['财势相和','有支出或损耗','小有所得','求财受阻','有进益之象'],
 ['相处和顺','推进较难，付出偏多','能成但进展慢','关系受阻','姻缘易成'],
 ['功名称意','付出较多，未必如愿','可成但较迟','求名遇阻','较易取得认可'],
 ['居住平稳','有耗财之象','居住有利','居住不利','有兴旺之象']]
 const seq=[U,idx(raw.slice(1,4)),idx(raw.slice(2,5)),B]
 const code=n=>(wx.indexOf(tr(n)[1])-wx.indexOf(tr(T)[1])+5)%5
 const sense=n=>interpretations[topic===8?4:topic][code(n)]+(code(n)===3?'（P21 · '+tr(n)[1]+'克'+tr(T)[1]+'，再查'+wx[(wx.indexOf(tr(n)[1])+3)%5]+'克'+tr(n)[1]+'）':'')
 if([0,1,2,8].includes(topic))facts={code:code(B),reason:tr(T)+'为体，变'+tr(B)+'，'+rel(B)+'，'+sense(B),obstacles:seq.slice(0,3).filter(n=>code(n)===3).length}
 const stages=topic>=4&&topic<=7?null:seq.map((n,j)=>'<div class="stage"><b>'+['起初','过程一','过程二','结果'][j]+'</b><span>'+tr(n)+' · '+rel(n).split('，')[0]+'</span><span>'+sense(n)+'</span></div>').join('')
 const seasons=[...new Set(seq.filter(n=>[3,4].includes(code(n))))].map(n=>tr(n)+'（'+(code(n)===4?'生体':'克体')+'，'+seq.flatMap((x,i)=>x===n?[['用','下互','上互','变'][i]]:[]).join('、')+'）对应'+['','戌亥','酉','午','卯','辰巳','子','丑寅','未申'][n]+'，农历'+['','九、十','八','五','二','三、四','十一','十二、正','六、七'][n]+'月、'+['','西北','西','南','东','东南','北','东北','西南'][n]+'方')
 const blocked=seq.flatMap((n,i)=>code(n)===3?[['用卦','下互','上互','变卦'][i]+' '+tr(n)]:[])
 const counter=blocked.length?'<p>P21、23 · '+blocked.join('、')+'克体，共 '+blocked.length+' 处。'+wx[(wx.indexOf(tr(T)[1])+3)%5]+'克'+tr(T)[1]+'，课中再取'+wx[(wx.indexOf(tr(T)[1])+1)%5]+'制约前者。按下方克体卦查月、方，过月即撤是课中摆件例的条件。次数仅指盘中位置。</p>':''
 if(topic===7){
 const five=[T,...seq],freq=Array.from({length:8},(_,i)=>five.filter(n=>n===i+1).length),high=Math.max(...freq)
 const clues=['晴明','阴而少雨','晴；夏季离多无坎，取烈日象','春夏多雷阵雨','风大','雨；冬季坎多无离，兼看雨雪','久雨转晴','阴天']
 const top=freq.flatMap((f,i)=>f===high?[tr(i+1)[0]+' × '+f+' · '+clues[i]]:[])
 explain('天时 · '+(high===1?'五卦各异':top.join(' / ')),'本卦、两互卦与变出的单卦共五项','P10 不分体用。五项为 '+five.map(tr).join('、')+'。'+(top.length>1?'出现次数相同，课中未给优先级，保留并列。':'按出现最多的卦取象。')+'季节条件需另核对，不能代替气象预报。',10)
 }else if(topic>=4&&topic<=6){
 const notes=[interpretations[4],['课中未单列比和','易有耗费','多吉','多凶','大吉'],['吉地','退运之象','吉','凶','兴隆之象']][topic-4]
 explain(scenario+' · '+notes[code(U)],tr(T)+'为体，'+tr(U)+'为用','体指'+['居住者','宅主','墓主'][topic-4]+'，用指'+scenario+'。'+rel(U)+'。本题按本卦体用对读，不把互卦写成后续事件。',[17,14,16][topic-4])
 }else  explain(scenario+' · 上'+tr(u)+'　下'+tr(r),'第'+k+'爻动　'+tr(U)+'变'+tr(B),'以'+tr(T)+'为体。按'+scenario+'占，起初'+sense(U)+'，中间两步为“'+sense(seq[1])+'”和“'+sense(seq[2])+'”，最后'+sense(B)+'。'+stages+'<p>P22 · '+[4,3].map(c=>{const matches=seq.filter(n=>code(n)===c);return (c===4?'生体':'克体')+(matches.length?'见于 '+matches.length+' 处':'未见，不定该项应期')}).join('；')+'。</p>'+counter+(seasons.length?'<p>应期参照 · P20、22、23<br>'+seasons.join('<br>')+'。这是卦气对应表，不能据此确定发生日期。</p>':''),topic===8?23:[12,11,13,15,17][topic])
  s+='<h3>上'+tr(u)+'　下'+tr(r)+'　动第'+k+'爻</h3>按卦序重排。'+u+'＋'+r+'＝'+(u+r)+'，除六取动爻，自下向上数。'
 s+=grid([T,U,B,idx(raw.slice(1,4)),idx(raw.slice(2,5))].map((n,i)=>['体','用','变','下互','上互'][i]+' · '+tr(n)+'<br>'+[...bits[n-1]].reverse().map(x=>x==='1'?'━━━━':'━　━').join('<br>')))
 }else if(v===1){
 let k=val('face'),n=Math.round(+opts.len*100),r=n%4608
 let lesson=37+Math.floor(((k+13)%24)/4)
 const cm=(r/100).toFixed(2),zone='财病离义官劫害本'[Math.floor(r/576)]
 const sectors=house(k)
 const mark='财德 宝库 六合 迎福 退财 公事 牢执 孤寡 长库 劫财 官鬼 失脱 添丁 益利 贵子 大吉 顺科 横财 进益 富贵 死别 退口 离乡 财失 灾至 死绝 病临 口舌 财至 登科 进宝 兴旺'.split(' ')[Math.floor(r/144)]
 const uses=[['入户门、客厅家具','迎福 横财 财至 大吉'],['主卧门窗、床头柜','财至 进宝 兴旺 六合'],['儿童房、学习桌','登科 贵子 大吉 益利']].filter(x=>x[1].includes(mark)).map(x=>x[0])

 explain(comp[(k+12)%24]+'山'+comp[k]+'向','鲁班尺 · '+zone+'区第'+(Math.floor(r/144)%4+1)+'小格 · '+mark,'P50 · '+(uses.length?'课例列举 '+uses.join(' / '):'未列入三组家具示例')+'。'+sectors.text+'。背靠入户门向外看，前方是'+comp[k]+'，背后是'+comp[(k+12)%24]+'。输入长度走完'+Math.floor(n/4608)+'整轮，余'+cm+'厘米。'+(k===12?'与 P43 户型同向，图上正南是入口。':'房间位置需要另对照户型。'),lesson)
 s='<h3>'+comp[(k+12)%24]+'山'+comp[k]+'向</h3>向与山相隔十二个山位。<p><button onclick="read('+lesson+')">查对应朝向 · P'+lesson+'</button></p>'+grid(['东南','南','西南','东','中央','西','东北','北','西北'].map((x,j)=>x+' · '+sectors.cells[j]+'\n'+['巽木','离火','坤土','震木','中','兑金','艮土','坎水','乾金'][j]+(k===12?'\n'+['','门','书房','','客厅','卫生间','卧室','厨房',''][j]:'')))+'P44–46 · 上南下北，对照外轮廓查缺角，再读该区五行。P47–49 · 看卧室形状、床位、陈设和房门，看厨房门是否直对入户门、卧室或卫生间，再查水火分隔、镜子与马桶位置。<br>鲁班尺每轮 46.08 cm，已满 '+Math.floor(n/4608)+' 轮，余 '+(r/100)+' cm。按左闭右开，落在「'+'财病离义官劫害本'[Math.floor(r/576)]+'」区第 '+(Math.floor(r/144)%4+1)+' 小格。'
 }else if(v===2){
 const a=['大安','留连','速喜','赤口','小吉','空亡'],kind=val('kind'),off=kind===5?1:0,x=(m-1+(off?+opts.age:0))%6,j=(x+d-1+off)%6,k=(j+h-1+off)%6
 const last=kind===4?(k+h-1)%6:k
 const meaning=kind===0?'按日加时查寻物口诀，'+(j===k?'两者重合，单看主体':a[j]+'加'+a[k])+'，课中意为“'+findText[j][k]+'”。实际寻找请先回想最后使用的位置。':kind===1?['宜静守，先稳住手头的事','事情有拖延，留出等待的时间','有较快进展的意味','留心言语争执','小有进展，循序渐进','事情尚未落实'][k]:kind===2?['平稳安定','进展偏慢','进展较快','容易争执','较为安稳','成事较难'][k]+'。这里只是婚姻盘的传统说法。':kind===3?['家宅安定','家中多杂事','居住顺遂','家中易有口舌','相对安稳','课中视为不利'][k]+'。实际居住条件要看房屋本身。':kind===4?'主体是'+a[k]+'，从这里再数一次时辰，得到命局'+a[last]+'。主体和命局分两栏看。':'这盘从年龄落点的下一位起月，每轮先移一格，最终时辰落在'+a[k]+'。只解读计数，不推断身体状况。'
 facts={index:k,reason:a[k]+' · '+meaning}
 explain((kind===4?'命局':'主体')+' · '+a[last],'月 '+a[x]+'　日 '+a[j]+'　时 '+a[k],meaning+(kind===1?quick57(k):'')+liu(kind,x,j,k,last,p,a),[61,57,62,63,65,69][kind])
 s+=(off?'年龄落 '+a[(+opts.age-1)%6]+'，每轮移一位再起。':'停在上一轮落点，直接从这里起初一或子时。')+grid(['月 · 辅助\n'+a[x],'日 · 客体\n'+a[j],'时 · 主体\n'+a[k]])+(kind===4?'再起一次时辰，命局为 '+a[(k+h-1)%6]:kind===0?'日加时　'+(j===k?'重合，取主体 '+a[k]:a[j]+'加'+a[k]):'末位为 '+a[k])
 }else if(v===3){
 let g=gan.indexOf(p[2][0])
 const relation=x=>{let a=gan.indexOf(x[0]);return [['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']][((a>>1)-(g>>1)+5)%5][(a^g)&1]}
 const hidden=['癸','己癸辛','甲丙戊','乙','戊乙癸','丙戊庚','丁己','己丁乙','庚壬戊','辛','戊辛丁','壬甲']
 const targets=[[],['正财','偏财'],['正财','偏财'],['正官'],[],[],[]][val('topic')]
 const hits=p.flatMap((x,i)=>[...(i===2?'':x[0]),...hidden[zhi.indexOf(x[1])]].map((c,j)=>targets.includes(relation(c))?'年月日时'[i]+'柱'+(i===2||j?'藏':'明')+c+'为'+relation(c):null).filter(Boolean))
 const summaryText=targets.length?'按课中关系取'+targets.join('、')+'。'+(hits.length?hits.join('；'):'原局明干与藏干未见对应项')+'。这是十神位置，不表示实际财富或关系结果。':'第三柱的'+gan[g]+'代表“我”。年干为'+relation(p[0])+'，月干为'+relation(p[1])+'，时干为'+relation(p[3])+'。'
 const links=[]
 for(const [type,groups,col] of [['五合',['甲己','乙庚','丙辛','丁壬','戊癸'],0],['六合',['子丑','寅亥','卯戌','辰酉','巳申','午未'],1],['六冲',['子午','丑未','寅申','卯酉','辰戌','巳亥'],1],['三合',['申子辰','亥卯未','寅午戌','巳酉丑'],1]]){
 groups.forEach((group,i)=>{
 const pos=[...group].map(c=>p.flatMap((x,j)=>x[col]===c?['年月日时'[j]+c]:[]).join('/'))
 if(pos.every(Boolean))links.push(pos.join('、')+' · '+type+(col===0?'（对应'+'土金水木火'[i]+'）':type==='三合'?'水木火金'[i]+'局':''))
 })
 }
 const start=zhi.indexOf('亥午寅酉寅酉巳子申卯'[g])
 const phases=p.map((x,i)=>'年月日时'[i]+x[1]+' · '+['长生','沐浴','冠带','临官','帝旺','衰','病','死','墓','绝','胎','养'][((zhi.indexOf(x[1])-start)*(g%2?-1:1)+12)%12])
 let yearText=''
 if([4,5].includes(val('topic'))){
 const year=+opts.annual
 if(!Number.isInteger(year)||year<1901||year>2099)throw Error('对照年份限 1901–2099')
 const stem=gan[(year-4)%10],z=(year-4)%12,aux='壬己甲乙戊丁丙己庚辛戊癸'[z]
 yearText='<p>P90 · '+year+' 年 '+stem+zhi[z]+'。以日干'+gan[g]+'比外，年干'+stem+'为主运（'+relation(stem)+'），年支'+zhi[z]+'按本支阴阳五行取辅运（'+relation(aux)+'）。'+(relation(stem)==='正财'&&relation(aux)==='正官'?'原课开店例把正财解作勤劳所得，把正官解作经营受规章约束。此组合不能预测盈亏。':'')+'这里按整年名义干支，不以藏干替代年支。仅供课例复盘。</p>'
 }
 explain(p.join('　'),'日主 · '+gan[g]+(g%2?'阴':'阳')+wx[g>>1],yearText+summaryText+pillarsExtra(p,g,hidden,relation,phases,val('topic'),[4,5].includes(val('topic'))?+opts.annual:0)+'<p>P80、83 · '+(links.join('；')||'未见完整五合、六合、六冲或三合')+'。只列组合，不据此认定合化。</p><p>P100 · 日干从'+zhi[start]+'长生，'+(g%2?'逆':'顺')+'数。'+phases.join('，')+'。日支看自身，月支看月令。P133 · 沐浴又称败，列入四厄。阶段名不指身体状况。</p>',[86,90,95,95,90,98,110][val('topic')])
 s+='<h3>四柱与藏干 · P101</h3>'+p.map((x,i)=>'<div class="stage"><b>'+'年月日时'[i]+'柱</b><span>'+x+'</span><span>'+[...hidden[zhi.indexOf(x[1])]].map(c=>c+' · '+relation(c)).join('，')+'</span></div>').join('')
 s+='日主为 '+gan[g]+wx[g>>1]+'，比较各柱天干与日干的五行方向、阴阳。'+p.map((x,j)=>{let a=gan.indexOf(x[0]),k=((a>>1)-(g>>1)+5)%5;return '<p>'+'年月日时'[j]+'柱　'+x+'　'+(j===2?'日主':['同我','我生','我克','克我','生我'][k]+' · '+[['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']][k][(a^g)&1])+'</p>'}).join('')
 }else if(v===4)s+=qimen(l,p,y+m+d+h)
 return {...answer,steps:clean(s),...(facts?{facts}:{})}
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
 [['值使',dest],['值符',to],...cir.filter(n=>n!==dest&&n!==to).map(n=>['旁宫',n])],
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
 const [de,doorm,st,stem]=symbols()
 const gloss=u=>god[u]+'（'+de[god[u]]+'） / '+door[u]+'门（'+doorm[door[u]]+'） / '+[...star[u]].map(c=>'天'+c+'（'+st[c]+'）').join('、')+' / 天盘'+[...sky[u]].map(c=>c+'（'+stem[c]+'）').join('、')+' / 地盘'+earth[u]+'（'+stem[earth[u]]+'）'
 if(n===(topic===1?targets[1][1]:topic===2?day:dest))facts={palace:palace(n),door:door[n],flags,clash:((gan.indexOf(p[2][0])>>1)-(gan.indexOf(p[3][0])>>1)+5)%5===2}
 const readings=['神看整体 '+god[n],'门看事件 '+door[n]+'门','星看人物 天'+star[n],'天盘看缘由 '+sky[n],'地盘作补充 '+earth[n]]
 if(topic===1&&label.includes('五合')&&god[n]==='值符'&&star[n]==='心'&&door[n]==='开'&&sky[n]==='癸'&&earth[n]==='壬')readings.push('P165 同组课例：天心取才干，开门取开创家业。讲者以值符缓解癸、壬的不利象，不单凭一干下结论。')
 if(topic===3){
 const e=gan.indexOf(earth[n])>>1
 readings.splice(0,5,'八神 '+god[n]+'，地盘 '+earth[n]+wx[e])
 if(label.startsWith('灶')||label.startsWith('水'))readings.push('P168 · 若另判此宫有煞，再查厨房'+['','北','西南','东','东南','','西北','西','东北','南'][n]+'侧，按'+wx[(e+3)%5]+'克'+wx[e]+'取象。不能仅凭落宫判凶。')
 }
 if(topic===2)readings.push(...[god[n]==='太阴'&&'太阴取暗中相助',door[n]==='死'&&'死门取财务困难',star[n].includes('禽')&&'天禽取统筹者',sky[n].includes('戊')&&'戊取决策失误',sky[n].includes('丁')&&'丁取转机',earth[n]==='庚'&&'庚取阻力'].filter(Boolean))
 if(topic===2&&n===9&&god[n]==='太阴'&&door[n]==='死'&&['禽','芮'].every(c=>star[n].includes(c))&&['戊','丁'].every(c=>sky[n].includes(c))&&earth[n]==='庚'&&!flags.length)
 readings.push('P166 · 离九复算：死门土不克离火，未见辛，离不属四隅，且不空。按天禽、天芮分读统筹与负担，戊与庚对应决策和眼前阻力，太阴与丁补后续助力和转机。仅作课例，不推断盈亏。')
 if(topic===0){
 const [dirName,weather]=({休:['北','冬'],生:['东北','阴天'],伤:['东','风雷'],杜:['东南','风'],景:['南','晴热、日中'],死:['西南','雨天'],惊:['西','雷电'],开:['西北','秋']})[door[n]]
 readings.push('P148 · '+door[n]+'门象义取'+dirName+'、'+weather+'。本位与落宫分开。')
 }
 if(topic!==3)readings.splice(0,5,'P144–150 · '+gloss(n))
 if(flags.includes('旬空')){
 const [near,far]=transfer(n)
 readings.push('P164 · 原宫保留，近空同位置查先天，远空同卦名找位置。两条为备选，不连续跳转。',...([near,far].map((u,i)=>(i?'远空':'近空')+' → '+palace(u)+' · '+gloss(u))))
 }
 if(flags.length)readings.push('课中用五成说明门迫、击刑的削弱，用八成说明入墓的削弱或空亡的转移，不相乘计分。')
 return '<div class="stage"><b>'+label+'</b><span>'+palace(n)+' · '+door[n]+'门</span><span>'+god[n]+' / 天'+star[n]+' / 天'+sky[n]+'地'+earth[n]+'<br>'+(flags.join('、')||'四害未见')+'<br>'+readings.join('<br>')+'</span></div>'
 }
 const soil=['辰','戌','丑','未'].includes(p[2][1])
 const context=['先看值使门与值符星，再分宫读神、门、星、天干、地干。旁宫用于核对，不都当作用神。<p>P134 · 天干火土同局，地支水土同局。'+(soil?'日支'+p[2][1]+'属土，长生起点与水支同查。':'')+'辰戌从申顺排，丑未从卯逆排。</p>','日干代表本人，按天干五合找配对的另一干。'+(pair==='甲'?'甲按时旬所遁之干代查。':''),'按原例取日干所在宫。先读四害，再以神看整体、星看人物、门看事件。','P167 先比时干'+p[3][0]+'和日干'+p[2][0]+'，'+(((gan.indexOf(p[2][0])>>1)-(gan.indexOf(p[3][0])>>1)+5)%5===2?'时克日，课中列为不利。':'未见时克日。')+'再看八神，遇凶神才合参地盘。按主卧、大门、厨房水火与卫生间分别取宫。这里是盘中取象，不代表实际户型。'][topic]
 explain((dir===1?'阳':'阴')+'遁'+start+'局 · 甲'+zhi[head]+'旬','天'+' 蓬芮冲辅禽心柱任英'[from]+'星在'+to+'宫　'+door[dest]+'门在'+dest+'宫',context+targets.map(examine).join('')+'<p>旬空 '+empty.map(x=>zhi[x]).join('')+' · 驿马 '+zhi[horse]+'。四害按 P162—164 的门、天盘干和空支检查。</p>',[162,165,166,167][topic])
  return '<h3>'+(dir===1?'阳':'阴')+'遁'+start+'局　甲'+zhi[head]+'遁'+hide+'</h3>年支、月、日、时支合计 '+total+'，除九取局。最近节气为'+jt+'。<p>旬空 '+empty.map(x=>zhi[x]).join('')+'，驿马 '+zhi[horse]+'。值符天'+' 蓬芮冲辅禽心柱任英'[from]+'落'+to+'宫，值使'+door[dest]+'门落'+dest+'宫。</p>'+grid(num.map(n=>'<b>'+n+'宫 '+(god[n]||'中五')+'</b>\n'+(n===5?'寄坤':star[n]+' · '+door[n]+'门')+'\n天'+(sky[n]||'—')+' 地'+earth[n]+'\n暗'+dark[n]+(empty.some(x=>home[x]===n)?' ○':'')+(home[horse]===n?' 马':'')))+'○ 为旬空。暗干起于 '+ds+' 宫。天、地、暗分别指天盘干、地盘干和暗干。'
}
}
function repeatRead(rows,a){
 const ids=rows.map(r=>a.indexOf(r.slice(1))),counts=a.map((_,i)=>ids.filter(x=>x===i).length)
 const tr=counts.findIndex(n=>n===3)
 const themes=['仕途与中晚年','三十岁前后的变化','婚姻反复','亲缘与金器意象','求财与债务','佛缘与修善']
 const pair=['文才与富贵','文昌与官位','桃花','官非与财物争议','分男女取象，课中另谈掌权','后代与晚境']
 let main=tr>=0?'三位优先，'+a[tr]+'三见，查“'+themes[tr]+'”':counts.includes(4)?'四重未单列，不拆成多组三重':counts.flatMap((n,i)=>{
 if(n!==2)return []
 const ok=i>1||rows.filter(r=>r===['阳大安','阴留连'][i]).length===2
 return [a[i]+'两见，'+(ok?'查“'+pair[i]+'”':'阴阳不合，退回单神')]
 }).join('；')||'无重位，回看命局单神'
 const hit=rows.filter(r=>r==='阳速喜').length===2&&rows.includes('阴速喜')?['双阳速喜＋阴速喜 → 四']:[]
 for(const [i,rule] of siblingRules().entries())if(counts[i]===2){
 for(const item of rule.split(' ')){
 const [cond,num]=item.split('=')
 if(!num)continue
 if(cond.startsWith('双阴')&&rows.filter(r=>r==='阴留连').length!==2)continue
 if(cond.startsWith('双阳')&&rows.filter(r=>r==='阳速喜').length!==2)continue
 const key=cond.replace(/^双[阴阳]/,'')
 const pos='月日时'.indexOf(key[0])
 const ok=pos>=0?key.slice(1)===a[ids[pos]]:key==='双安'?counts[0]===2:rows.some(r=>r.endsWith(key))
 if(ok)hit.push(a[i]+'重见＋'+cond.replace('双阴','（所重者双阴）')+' → '+num)
 }
 }
 return '<p>P68 · '+main+'。双大安须双阳，双留连须双阴。三见不分阴阳。</p><p>P73 · 兄弟盘另查，以下为口诀原数，不推断现实家庭。'+(hit.join('；')||'未合所列条件，不补人数')+'。多条并存时保留各条。</p>'
}
function siblingRules(){
 return ['月赤口=四 日赤口=三 时赤口=五','月赤口=四 日赤口=三 时赤口=二 双阴赤口=四 双阴阴赤口=二 双阴阴速喜=三 双阴速喜=二 双阴双安=二','阴赤口=三 大安=二 留连=四','阴大安=三 时大安=一或二 留连=二 速喜=三 小吉=一 空亡=二','空亡=二 阴大安=三 阴留连=二 阴速喜=四 阴赤口=二 大安=三 速喜=四 时赤口=二','']
}
function spiritIndex(){
 return ['— 堂口香根 两香碗 病鬼 老阳 祖辈','坎外 — 门神 吊颈 替人 仰药','佛缘 仙人 — 五路财神 观音 地藏','十路 枪伤 狐仙 — 许愿 女鬼','天神 落位 游魂 仙家 — 地神','土地 黄仙 八卦 狐仙 狐仙 —']
}
function spirit(ids,a){
 for(let i=0;i<6;i++)if(ids.filter(x=>x===i).length===2){
 const j=ids.find(x=>x!==i)
 return '<p>P'+(i<3?71:72)+' · '+a[i]+'两见，另见'+a[j]+'。课件检索词“'+spiritIndex()[i].split(' ')[j]+'”。仅为民俗故事索引，不作病因或处置判断。</p>'
 }
 return ' P71–72 要求恰好两同一异，本次不套用。'
}
function transfer(n){
 const near=[0,2,4,9,7,5,8,1,3,6]
 return [near[n],near.indexOf(n)]
}
function symbols(){
 return [{值符:'组织、统领',腾蛇:'惊疑、虚浮',太阴:'隐蔽、护佑',六合:'合作、包容',白虎:'威严、争斗',玄武:'玄虚、难测',九地:'稳定、谦和',九天:'高远、行动'},
 {休:'休整、停歇',生:'生长、生机',伤:'损耗、妨碍',杜:'遮掩、限制',景:'文书、景观',死:'执着、停滞',惊:'惊疑、口舌',开:'公开、开创'},
 {蓬:'智谋、冒险',芮:'差错',冲:'急进、冲劲',辅:'文雅、修养',禽:'守信、凝聚',心:'机智、领导',柱:'争斗、支撑',任:'担当、承受',英:'才智、秀丽'},
 {甲:'统领',乙:'希望、转机',丙:'变故',丁:'顺利、转机',戊:'财务、决断',己:'谋划',庚:'阻力',辛:'差错、变革',壬:'流动、团圆',癸:'变化'}]
}
function pillarsExtra(p,g,hidden,relation,phases,topic,year){
 const e=g>>1,month=p[1][1],dy=phases[2].split(' · ')[1],animal=p[0][1]
 const noble=['丑未','子申','亥酉','亥酉','丑未','子申','寅午','寅午','巳卯','巳卯'][g],blade='卯寅午巳午巳酉申子亥'[g],joy='酉申未午巳辰卯寅丑子亥戌'[zhi.indexOf(animal)]
 const matches=t=>p.flatMap((x,i)=>t.includes(x[1])?['年月日时'[i]+x[1]]:[]).join('、')||'未见'
 const strength=['长生','冠带','临官','帝旺'].includes(dy)?'四旺，取强':['沐浴','死','墓','绝'].includes(dy)?'四厄，取弱':dy==='衰'?'P99 归四平，P100 甲辰例取弱，保留差异':'四平，不强判'
 const season=['寅卯','巳午','巳午辰戌丑未','申酉','亥子'][e].includes(month)?'得令，旺':['申酉','亥子','寅卯','巳午','辰戌丑未'][e].includes(month)?'失令，衰':'两表未列'
 const branch=p.map(x=>[...hidden[zhi.indexOf(x[1])]].map(relation))
 let result='<p>P99–101 · 日支'+p[2][1]+'临'+dy+'（'+strength+'），月令'+month+'（'+season+'）。天乙查'+noble+'：'+matches(noble)+'。刃煞查'+blade+'：'+matches(blade)+'。按年柱支'+animal+'查天喜在'+joy+'年'+(year?'，'+year+'年'+(zhi[(year-4)%12]===joy?'相合':'不合'):'')+'。</p>'
 const key=role=>[...gan].find(c=>relation(c)===role)
 if(topic===2||topic===3)result+='<p>P95 · '+(topic===2?'先区分正财'+key('正财')+'与偏财'+key('偏财')+'，本课婚姻例主取正财'+key('正财'):'按正官取'+key('正官'))+'。由日干推出的代表干，和原局是否出现是两件事。</p>'
 if(topic===5){
 const years=[]
 for(let y=year;y<=Math.min(2099,year+59);y++){
 const z=zhi[(y-4)%12],c=gan[(y-4)%10]
 if(((y-4)%10>>1)===(e+4)%5&&['寅卯','巳午','辰戌丑未','申酉','亥子'][(e+2)%5].includes(z))years.push(y+c+z)
 }
 result+='<p>P98 · '+[4,0,2].map((k,i)=>['独立经营看生我','合作看同我','受雇看我克'][i]+' → '+wx[(e+k)%5]+'、'+'东南中西北'[(e+k)%5]+((e+k)%5===2?'央':'方')).join('；')+'。</p>从'+year+'年起查一甲子，最晚到2099。小规模例只看年干'+gan.slice((e+4)%5*2,(e+4)%5*2+2)+'；合看年支还须见'+['寅卯','巳午','辰戌丑未','申酉','亥子'][(e+2)%5]+'，双条件年份为'+(years.join('、')||'区间内未见')+'。仅为课程演算。'
 }
 const ref={正财:102,偏财:103,正印:104,偏印:105,正官:106,七杀:107,食神:108,伤官:109,比肩:110,劫财:110}
 const linked=[]
 for(const i of [2,0,1,3]){
 const roles=i===2?branch[i]:[relation(p[i])]
 for(const r of roles){
 const tag='年月日时'[i]+(i===2?'支藏':'干')+r
 const clues=[]
 const seen=(j,...names)=>names.filter(n=>branch[j].includes(n)).forEach(n=>clues.push('年月日时'[j]+'支藏'+n))
 const stage=(...names)=>names.forEach(n=>{if(phases[i].endsWith(n))clues.push('本支临'+n)})
 if(r==='正财'){
 if(i===0){seen(0,'正官');clues.push('月令'+season)}
 if(i===2)seen(2,'食神')
 if(i===1){
 const food=branch[1].filter(x=>['食神','伤官'].includes(x))
 clues.push(food.length?'月支藏'+food.join('、'):'月支未藏食神或伤官','月令'+season,'月支'+(phases[1].endsWith('临官')?'临官（禄）':'未临官'))
 }
 }
 if(r==='偏财'){if(i===3)seen(3,'比肩','劫财');if(i===0&&relation(p[3])==='劫财')clues.push('时干劫财');if(i===2&&matches(zhi[(zhi.indexOf(p[2][1])+6)%12])!=='未见')clues.push('日支遇冲')}
 if(r==='正印'){if(i===0){seen(0,'食神');stage('临官','长生')}if(i>=2)seen(i,'正官')}
 if(r==='偏印'){if(i===0)for(const j of [1,3])if(['食神','伤官','正印'].includes(relation(p[j])))clues.push('年月日时'[j]+'干'+relation(p[j]));if(i===1&&matches(blade)!=='未见')clues.push('见刃煞')}
 if(r==='正官'){if(i===3)stage('临官');if(i===1&&matches(blade)!=='未见')clues.push('见刃煞')}
 if(r==='七杀'){if(i===0){
 const missing=[!branch[0].includes('正印')&&'年支正印',!branch[0].some(x=>['食神','伤官'].includes(x))&&'年支食伤',matches(blade)==='未见'&&'四支刃煞'].filter(Boolean)
 clues.push(missing.length?'年柱组合尚缺'+missing.join('、'):'年支同藏正印与食伤，四支见刃煞')
 }if(i===1){seen(1,'正印','正官');if(matches(blade)!=='未见')clues.push(branch[1].includes('正印')?'刃煞与月藏正印并见，P107 取将帅象':'见刃煞')}if(i===3){seen(3,'食神','伤官');clues.push('日支'+strength+'，刃煞'+matches(blade))}}
 if(r==='食神'&&i===1){stage('长生');seen(1,'偏印')}
 if(r==='伤官'&&i>=2){seen(i,'正财');if(i===3)seen(3,'劫财')}
 if(ref[r]===110&&i===2)seen(2,'正财')
 linked.push(tag+' · P'+ref[r]+(clues.length?'，并见'+clues.join('、'):'，查该位置单项'))
 }
 }
 if(topic===6||topic===0){
 const first=zhi.indexOf('亥午寅酉寅酉巳子申卯'[g])
 result+='<p>P100 · '+gan[g]+'日完整十二长生</p>'+['长生','沐浴','冠带','临官','帝旺','衰','病','死','墓','绝','胎','养'].map((st,k)=>st+' '+zhi[(first+(g%2?-k:k)+12)%12]).join('　')
 }
 if(topic===6||topic===0)result+='<p>P102–110 · 只在条文冲突时按日、年、月、时次序复核。日柱查藏干，其他三柱先看明干。</p>'+linked.join('<br>')
 return result
}

function house(k){
 // P37–42 以壬山丙向起，每课四向。九宫数字按洛书，未列为平。
 const [good,bad]=['921/6784','978/346','978/346','2518/7','98/7634','98/7634','345/976','765/3421','765/3421','456/92718','456/3921','456/3921','918/764','921/346','921/346','2568/349','283/61','283/61','213/976','789/1342','789/1342','647/9213','6534/19','6534/19'][(k+13)%24].split('/')
 const cells=num.map(n=>good.includes(n)?'吉':bad.includes(n)?'凶':'平')
 const names=['东南','南','西南','东','中央','西','东北','北','西北']
 const entry=['北','东北','东','东南','南','西南','西','西北'][Math.floor((k+1)/3)%8]
 const candidates=names.filter((x,i)=>x!==entry&&cells[i]!=='凶')
 return {cells,entry,candidates,text:'P43 · 入户方向在'+entry+'。按正门占区的课例假设，先排除该区和凶位，重要房间可对照'+candidates.join('、')+'。实际门位以图纸为准。'+['吉','凶','平'].map(c=>c+'位 '+names.filter((_,i)=>cells[i]===c).join('、')).join('；')}
}
function quick57(k){
 const rows=[
 ['守成，少谈扩张','稳定中注意新鲜感','工作平稳，留意锋芒','暂未主动联络'],
 ['阻滞，有耗损象','沟通不畅或一方强势','受制约，推进较慢','在外逗留'],
 ['先耗后得，偏短期','初期热络，久处防口舌','进展较快，注意文书疏漏','接近抵达'],
 ['起落较大','容易起争执','课中区分武职、体力工作和文职','有事牵绊'],
 ['借他人之力','可经介绍，已有关系较顺','留意账目与上下沟通','接近抵达'],
 ['求取较难','留意外界引起的分歧','进度受人事影响','途中有阻']]
 return '<p>P57 · 单看主体，按题分读</p>'+rows[k].map((s,i)=>['财','感情','事业','行人'][i]+' · '+s).join('<br>')+'<p>行人是原课中的来人话题，不能用于判断实际行踪。下列日加时另查。</p>'
}
function liu(kind,x,j,k,last,p,a){
 if(kind===5)return spirit([x,j,k],a)
 if(kind===3)return ' P63 按抵达住宅时刻起课。'
 if(kind===4){
 if(!p)return ' P65–73 请切换公历换算并输入出生年月日时，才能核对阴阳和组合。'
 const rows=[x,j,k,last].map((n,i)=>'阳阴'[gan.indexOf(p[Math.min(i+1,3)][0])%2]+a[n])
 return '<p>P65–66 · 月、日、时干依次定阴阳，命局随时干。'+rows.map((r,i)=>['辅助','客体','主体','命局'][i]+r).join('，')+'。</p>'+repeatRead(rows,a)
 }
 if(kind!==1&&kind!==2)return ''
 if(j===k)return ' 日时重合，P58 未另列组合。'
 const row=['|办事欠周全/婚期稍缓|自己发起/自己提亲|推进不顺/有分离象|事情由己/婚事可成|诸事不顺/',
 '办事有分歧/有喜事，先苦后甜||自己做主/有诚意|/有分离象|暂缓提议/|/有分歧',
 '平安/可成|/暂难谈定||需外出/多走动|/有人提亲|/有分歧',
 '有险阻/较难|有困难/|防争议/取决于自己||主动提起/难成|/难成',
 '两全/当日可定|有反复/有人阻挠|从头开始/可成|外出办理/有难处||/再考虑',
 '欠周全/重归于好|困难较多/重新商定|反观自身/有定数|有争议/难定|有猜疑/有喜事|'][j].split('|')[k].split('/')[kind-1]
 return '<p>P58 · '+a[j]+'加'+a[k]+'（日为客，时为主）。'+(row?'合看取“'+row+'”。':'该项未提取到明确断语，保留单神解释。')+'</p>'
}
const findText=[
['多在家里','往西北找','当日可见','不易找回','未出家门','踪迹难寻'],
['藏在家中','南方，位置在变','三天内有线索','难寻','往东南找','暂无线索'],
['仍在家中','位置在变，落点未定','正南至西南（向西展开四十五度）','往正北找','在家里','不久可见'],
['往东北找','难寻','很快有着落','往西尽早找','位置不明，主体小吉可继续找','难寻'],
['可能自己出现','往西南找','院内或小区内','难寻','西南方','往正东找'],
['可能是反复忘放','难寻','在家里','可能已走远','回家里找','踪迹难寻']]
const names=['meihua','home','liuren','bazi','qimen']
function run(a,detail=false){
 if(a.method==='compare')return require('./compare.cjs')(a,run)
 let {date,time,method='all',calendar='solar',kind=0,age,face,len,nums}=a
 if(!['all',...names].includes(method))throw Error('未知方法')
 const topic=a.topic??0
 if(!Number.isInteger(topic)||topic<0||topic>({meihua:8,bazi:6,qimen:3}[method]??0))throw Error('请按单项方法选择 topic')
 if(method==='home'){
  if(!comp.includes(face)||face.length!==1)throw Error('请提供准确的二十四山向字')
  let k=comp.indexOf(face)
  if(len==null)return {mountain:comp[(k+12)%24],facing:face,...house(k),lesson:37+Math.floor(((k+13)%24)/4)}
  if(!Number.isFinite(len)||len<0)throw Error('长度须为非负厘米数')
  return compute(1,null,{face:k,len})
 }
 if(nums){
  if(method!=='meihua'||!Array.isArray(nums)||nums.length!==2||!nums.every(x=>Number.isInteger(x)&&x>=1&&x<=8))throw Error('报数需要两个1到8的整数')
  return compute(0,null,{mode:2,topic,a:nums[0],b:nums[1]})
 }
 if(!/^\d{4}-\d\d-\d\d$/.test(date)||!['solar','lunar'].includes(calendar))throw Error('请提供完整公历或农历日期')
 let [Y,M,D]=date.split('-').map(Number)
 if(Y<1901||Y>2099||D<1||M<1||M>12)throw Error('日期超出范围')
 if(calendar==='lunar'){
  let l=Lunar.fromYmd(Y,a.leap?-M:M,D)
  if(l.getMonth()!==(a.leap?-M:M)||l.getDay()!==D)throw Error('农历日期不成立')
  date=l.getSolar().toYmd();[Y,M,D]=date.split('-').map(Number)
 }else if(a.leap||new Date(Date.UTC(Y,M-1,D)).toISOString().slice(0,10)!==date)throw Error('公历日期不成立')
 if(!Number.isInteger(kind)||kind<0||kind>5||kind===5&&(!Number.isInteger(age)||age<1||age>120))throw Error('请检查盘式和年龄')
 const methods=method==='all'?[0,2,3,4]:[names.indexOf(method)]
 if(time!=null&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('时间应为 HH:MM')
 const times=time==null?['00:00',...Array.from({length:11},(_,i)=>String(2*i+2).padStart(2,'0')+':00'),'23:00']:[time]
 return times.map(t=>{
  let solar=Solar.fromYmdHms(Y,M,D,...t.split(':').map(Number),0),l=solar.getLunar(),p=l.getBaZi()
  const results={}
  for(const i of methods){
   const r=compute(i,solar,{kind,age,topic,annual:a.annual})
   if(!detail)delete r.facts
   results[names[i]]=detail||times.length===1?r:[r.result,r.detail]
  }
  return {date,time:t,sample:time==null,lunar:l.toString(),pillars:p,results}
 })
}
try{const data=JSON.parse(require('fs').readFileSync(0,'utf8').replace(/^\uFEFF/,''));console.log(JSON.stringify(Array.isArray(data)?data.map(run):run(data),null,2))}
catch(e){console.error(e.message);process.exitCode=1}
