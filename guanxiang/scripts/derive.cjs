const {Solar,Lunar}=require('./lunar.js')
const gan='甲乙丙丁戊己庚辛壬癸',zhi='子丑寅卯辰巳午未申酉戌亥',wx='木火土金水',num=[4,9,2,3,5,7,8,1,6],cir=[1,8,3,4,9,2,7,6],comp='子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬'
const grid=a=>a.join('<br>'), clean=s=>s.replace(/<button.*?<\/button>/g,'').replace(/<[^>]*>/g,' ').replace(/ +/g,' ').trim()
function compute(v,solar,opts={}){
 let l=solar?.getLunar(),p=l?.getBaZi(),m=Math.abs(l?.getMonth()),d=l?.getDay(),h=p?zhi.indexOf(p[3][1])+1:0,y=l?zhi.indexOf(l.getYearZhi())+1:0,s='',answer
 const val=k=>opts[k]??(k==='mode'?1:0)
 const explain=(result,detail,reading,lesson)=>{answer={result,detail,reading,lesson}}
 if(v===0){
 let a=val('mode')===2?+opts.a:(y+m+d)%8||8,b=val('mode')===2?+opts.b:(y+m+d+h)%8||8
 if(val('mode')!==2)s+='<p>年支、月、日相加为 '+(y+m+d)+'，加时支后为 '+(y+m+d+h)+'。除八取数得 '+a+'、'+b+'。</p>'
 let u=Math.min(a,b),r=Math.max(a,b),k=(u+r)%6||6,bits=['111','110','101','100','011','010','001','000'],raw=bits[r-1]+bits[u-1],T=k>3?r:u,U=k>3?u:r,idx=x=>bits.indexOf(x)+1,B=idx([...bits[U-1]].map((x,j)=>j===(k-1)%3?1-x:x).join('')),tr=n=>' 乾兑离震巽坎艮坤'[n]+' 金金火木木水土土'[n]
 const rel=n=>['比和，双方五行相同','体生用，主体向外付出','体克用，主体占主动','用克体，主体受到制约','用生体，外部给予支持'][(wx.indexOf(tr(n)[1])-wx.indexOf(tr(T)[1])+5)%5]
 explain('上'+tr(u)+' · 下'+tr(r),'第'+k+'爻动　'+tr(U)+'变'+tr(B),'以'+tr(T)+'为体，'+tr(U)+'为用。起初是'+rel(U)+'。变卦为'+tr(B)+'，此时是'+rel(B)+'。这里按体用关系读前后变化。',val('mode')===2?7:9)
 s+='<h3>上'+tr(u)+'　下'+tr(r)+'　动第'+k+'爻</h3>按卦序重排。'+u+'＋'+r+'＝'+(u+r)+'，除六取动爻，自下向上数。'
 s+=grid([T,U,B,idx(raw.slice(1,4)),idx(raw.slice(2,5))].map((n,i)=>['体','用','变','下互','上互'][i]+' · '+tr(n)+'<br>'+[...bits[n-1]].reverse().map(x=>x==='1'?'━━━━':'━　━').join('<br>')))
 }else if(v===1){
 let k=val('face'),n=Math.round(+opts.len*100),r=n%4608
 let lesson=37+Math.floor(((k+13)%24)/4)
 const cm=(r/100).toFixed(2),zone='财病离义官劫害本'[Math.floor(r/576)]
 explain(comp[(k+12)%24]+'山'+comp[k]+'向','鲁班尺 · '+zone+'区第'+(Math.floor(r/144)%4+1)+'小格','背靠入户门向外看，前方是'+comp[k]+'，背后是'+comp[(k+12)%24]+'。输入长度走完'+Math.floor(n/4608)+'整轮，余'+cm+'厘米。'+(k===12?'与 P43 户型同向，图上正南是入口。':'房间位置需要另对照户型。'),lesson)
 s='<h3>'+comp[(k+12)%24]+'山'+comp[k]+'向</h3>向与山相隔十二个山位。<p><button onclick="read('+lesson+')">查对应朝向 · P'+lesson+'</button></p>'+grid(['东南','南','西南','东','中央','西','东北','北','西北'].map((x,j)=>x+(k===12?'\n'+['凶','吉 · 门','平 · 书房','凶','平 · 客厅','吉 · 卫生间','吉 · 卧室','平 · 厨房','凶'][j]:'')))+'鲁班尺每轮 46.08 cm，已满 '+Math.floor(n/4608)+' 轮，余 '+(r/100)+' cm。按左闭右开，落在「'+'财病离义官劫害本'[Math.floor(r/576)]+'」区第 '+(Math.floor(r/144)%4+1)+' 小格。'
 }else if(v===2){
 const a=['大安','留连','速喜','赤口','小吉','空亡'],kind=val('kind'),off=kind===5?1:0,x=(m-1+(off?+opts.age:0))%6,j=(x+d-1+off)%6,k=(j+h-1+off)%6
 const last=kind===4?(k+h-1)%6:k
 const meaning=kind===0?'按日加时查寻物口诀，'+(j===k?'两者重合，单看主体':a[j]+'加'+a[k])+'，课中意为“'+findText[j][k]+'”。实际寻找请先回想最后使用的位置。':kind===1?['宜静守，先稳住手头的事','事情有拖延，留出等待的时间','有较快进展的意味','留心言语争执','小有进展，循序渐进','事情尚未落实'][k]:kind===2?['平稳安定','进展偏慢','进展较快','容易争执','较为安稳','成事较难'][k]+'。这里只是婚姻盘的传统说法。':kind===3?['家宅安定','家中多杂事','居住顺遂','家中易有口舌','相对安稳','课中视为不利'][k]+'。实际居住条件要看房屋本身。':kind===4?'主体是'+a[k]+'，从这里再数一次时辰，得到命局'+a[last]+'。主体和命局分两栏看。':'这盘从年龄落点的下一位起月，每轮先移一格，最终时辰落在'+a[k]+'。只解读计数，不推断身体状况。'
 explain((kind===4?'命局':'主体')+' · '+a[last],'月 '+a[x]+'　日 '+a[j]+'　时 '+a[k],meaning,[61,57,62,63,65,69][kind])
 s+=(off?'年龄落 '+a[(+opts.age-1)%6]+'，每轮移一位再起。':'停在上一轮落点，直接从这里起初一或子时。')+grid(['月 · 辅助\n'+a[x],'日 · 客体\n'+a[j],'时 · 主体\n'+a[k]])+(kind===4?'再起一次时辰，命局为 '+a[(k+h-1)%6]:kind===0?'日加时　'+(j===k?'重合，取主体 '+a[k]:a[j]+'加'+a[k]):'末位为 '+a[k])
 }else if(v===3){
 let g=gan.indexOf(p[2][0])
 const relation=x=>{let a=gan.indexOf(x[0]);return [['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']][((a>>1)-(g>>1)+5)%5][(a^g)&1]}
 explain(p.join('　'),'日主 · '+gan[g]+(g%2?'阴':'阳')+wx[g>>1],'第三柱的'+gan[g]+'代表“我”。以它为参照，年干'+p[0][0]+'是'+relation(p[0])+'，月干'+p[1][0]+'是'+relation(p[1])+'，时干'+p[3][0]+'是'+relation(p[3])+'。这里只比较明干，未计地支藏干。',86)
 s+='日主为 '+gan[g]+wx[g>>1]+'，比较各柱天干与日干的五行方向、阴阳。'+p.map((x,j)=>{let a=gan.indexOf(x[0]),k=((a>>1)-(g>>1)+5)%5;return '<p>'+'年月日时'[j]+'柱　'+x+'　'+(j===2?'日主':['同我','我生','我克','克我','生我'][k]+' · '+[['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']][k][(a^g)&1])+'</p>'}).join('')
 }else if(v===4)s+=qimen(l,p,y+m+d+h)
 return {...answer,steps:clean(s)}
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
 const el=' 水土木木土金金土火',me={开:'金',惊:'金',休:'水',生:'土',死:'土',伤:'木',杜:'木',景:'火'}[door[dest]],forced=(wx.indexOf(el[dest])-wx.indexOf(me)+5)%5===2
 explain((dir===1?'阳':'阴')+'遁'+start+'局 · 甲'+zhi[head]+'旬','天'+' 蓬芮冲辅禽心柱任英'[from]+'星在'+to+'宫　'+door[dest]+'门在'+dest+'宫','值使'+door[dest]+'门属'+me+'，落'+dest+'宫属'+el[dest]+'。'+(forced?'门克宫，按课中规则构成门迫。':'门不克宫，这扇门不构成门迫。')+'旬空为'+empty.map(x=>zhi[x]).join('')+'，驿马在'+zhi[horse]+'。这只检查值使门，整盘还要选用神。',162)
 return '<h3>'+(dir===1?'阳':'阴')+'遁'+start+'局　甲'+zhi[head]+'遁'+hide+'</h3>年支、月、日、时支合计 '+total+'，除九取局。最近节气为'+jt+'。<p>旬空 '+empty.map(x=>zhi[x]).join('')+'，驿马 '+zhi[horse]+'。值符天'+' 蓬芮冲辅禽心柱任英'[from]+'落'+to+'宫，值使'+door[dest]+'门落'+dest+'宫。</p>'+grid(num.map(n=>'<b>'+n+'宫 '+(god[n]||'中五')+'</b>\n'+(n===5?'寄坤':star[n]+' · '+door[n]+'门')+'\n天'+(sky[n]||'—')+' 地'+earth[n]+'\n暗'+dark[n]+(empty.some(x=>home[x]===n)?' ○':'')+(home[horse]===n?' 马':'')))+'○ 为旬空。暗干起于 '+ds+' 宫。天、地、暗分别指天盘干、地盘干和暗干。'
}
}
const findText=[
['多在家里','往西北找','当日可见','不易找回','未出家门','踪迹难寻'],
['藏在家中','南方，位置在变','三天内有线索','难寻','往东南找','暂无线索'],
['仍在家中','去向未定','偏南方','往正北找','在家里','不久可见'],
['往东北找','难寻','很快有着落','往西尽早找','位置不明','难寻'],
['可能自己出现','往西南找','院内或小区内','难寻','西南方','往正东找'],
['可能是反复忘放','难寻','在家里','可能已走远','回家里找','踪迹难寻']]

const names=['meihua','home','liuren','bazi','qimen']
function run(a){
 let {date,time,method='all',calendar='solar',kind=0,age,face,len,nums}=a
 if(!['all',...names].includes(method))throw Error('未知方法')
 if(method==='home'){
  if(!comp.includes(face)||face.length!==1)throw Error('请提供准确的二十四山向字')
  let k=comp.indexOf(face)
  if(len==null)return {mountain:comp[(k+12)%24],facing:face,lesson:37+Math.floor(((k+13)%24)/4)}
  if(!Number.isFinite(len)||len<0)throw Error('长度须为非负厘米数')
  return compute(1,null,{face:k,len})
 }
 if(nums){
  if(method!=='meihua'||!Array.isArray(nums)||nums.length!==2||!nums.every(x=>Number.isInteger(x)&&x>=1&&x<=8))throw Error('报数需要两个1到8的整数')
  return compute(0,null,{mode:2,a:nums[0],b:nums[1]})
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
   const r=compute(i,solar,{kind,age})
   results[names[i]]=times.length===1?r:[r.result,r.detail]
  }
  return {date,time:t,sample:time==null,lunar:l.toString(),pillars:p,results}
 })
}
try{const data=JSON.parse(require('fs').readFileSync(0,'utf8').replace(/^\uFEFF/,''));console.log(JSON.stringify(Array.isArray(data)?data.map(run):run(data),null,2))}
catch(e){console.error(e.message);process.exitCode=1}
