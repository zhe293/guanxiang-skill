# coding: utf-8
"""Generate the seven reading editions. Run from book/ with Python 3.9+ and PyMuPDF."""
import fitz as z, math, json,re,os,sys
from pathlib import Path as P
out=P(sys.argv[1] if len(sys.argv)>1 else 'dist');out.mkdir(exist_ok=True)
read=lambda f:P(f).read_text(encoding='utf-8-sig')
load=lambda f:json.loads(read(f))
courses=load('index.json');rooms,lost=load('tables.json')
vol=['合参','梅花易数','阳宅风水','道传小六壬','子平八字','奇门遁甲','麻衣神相']
cn='〇一二三四五六七八九'
chapters=[l.split('|') for f in ['chapters.txt','later.txt'] for l in read(f).splitlines() if l]
examples=load('examples.json')
for v,section in zip([1,2,3,3,3,4,4,4,5,5,5,6],read('../guanxiang/references/advanced.md').split('\n## ')[1:]):
 head,rest=section.split('\n',1);t,r=head.rsplit(' · ',1)
 rows=[[a.strip(),b.strip()] for a,b in re.findall(r'\*\*(.*?)\*\*\s*([^\n]+)',rest)]
 assert rows
 examples.append([v,t,r,rows])
def C(s):return tuple(i/255 for i in bytes.fromhex(s))
ink,red,light,paper,grey,line,rose=[C(x) for x in ['1b1b1c','ad3929','f6f3ee','fffefa','5d5854','ded8ce','fae9e2']]
files=[P(os.getenv('FONT_DIR','C:/Windows/Fonts'))/x for x in ('msyh.ttc','simkai.ttf')]
fonts=[z.Font(fontfile=str(x)) for x in files]
def width(t,n,f=0):return fonts[f].text_length(str(t),fontsize=n)
def text(x,y,t,n=13,c=ink,f=0,align=0,m=510):
 t=str(t);n=min(n,n*m/max(width(t,n,f),1));x-=width(t,n,f)*align
 assert 0<=x and x+width(t,n,f)<596 and y<839,(len(d),x,y,t)
 p.insert_text((x,y),t,fontname='F'+str(f),fontfile=str(files[f]),fontsize=n,color=c)
def mid(x,y,t,n=13,c=ink,m=510):text(x,y,t,n,c,0,.5,m)
def rect(x,y,w,h,c):p.draw_rect((x,y,x+w,y+h),color=None,fill=c)
def stroke(a,b,c=ink,w=1):p.draw_line(a,b,color=c,width=w)
def circle(x,y,r,c=ink,fill=None,w=1):p.draw_circle((x,y),r,color=c,fill=fill,width=w)
def arrow(a,b,c=red,w=1.6):
 stroke(a,b,c,w);ang=math.atan2(b[1]-a[1],b[0]-a[0])
 for s in [-.55,.55]:stroke(b,(b[0]-7*math.cos(ang+s),b[1]-7*math.sin(ang+s)),c,w)
def lines(t,n,m=494):
 a=[];s=''
 for ch in t:
  if width(s+ch,n)>m:
   if ch in '。，、；！？”）’：' or s[-1] in '“（‘':a.append(s[:-1]);s=s[-1]
   else:a.append(s);s=''
  s+=ch
 return a+[s]
def para(t,y,n=13,x=49,m=494):
 for l in lines(t,n,m):text(x,y,l,n);y+=n*1.65
 return y
def pg(label,c=paper):
 global p
 p=d.new_page(width=595,height=842);rect(0,0,595,842,c)
 if not label:return
 text(47,36,'观 象 笔 记     /     '+label,10,grey);text(548,36,'图解研习本    3.3.5',10,grey,0,1)
 for y in [50,792]:stroke((47,y),(548,y),line,.65)
 text(47,815,'返回目录',10,red);text(548,815,'%03d'%len(d),11,ink,0,1)
 jump(44,799,110,822,'contents')
def jump(x,y,r,b,key):links.append((p.number,(x,y,r,b),key))
def heading(t,r):
 text(47,85,r,11,red);text(46,126,t,25,ink,1,m=498)
def table(rows,x=54,y=211,w=487,h=214,head=True,n=13,first=False):
 for i,row in enumerate(rows):
  cw=w/len(row);rh=h/len(rows)
  for j,val in enumerate(row):
   color=ink if head and not i else rose if first and not j else paper if i%2 else light
   rect(x+j*cw,y+i*rh,cw-1,rh-1,color)
   mid(x+(j+.5)*cw,y+(i+.5)*rh+n*.33,val,n,paper if color==ink else red if first and not j else ink,cw-9)
def matrix(arr,x=61,y=211,w=473,h=216,hot=()):
 for i,r in enumerate(arr):
  a=x+i%3*w/3;b=y+i//3*h/3
  rect(a,b,w/3-3,h/3-3,rose if i in hot else paper)
  row=r.split('/')
  for j,l in enumerate(row):mid(a+w/6,b+h/6+3+(j-(len(row)-1)/2)*18,l,13 if not j else 11,red if i in hot and not j else ink,w/3-9)
def trig(x,y,bits,w=62,step=13,hot=0):
 for j,s in enumerate(bits):
  if j+1==hot:p.draw_rect(z.Rect(x-w/2-5,y-j*step-3,x+w/2+5,y-j*step+step*.44+3),color=red,width=.85)
  c=red if j+1==hot else ink
  if s=='1':rect(x-w/2,y-j*step,w,step*.44,c)
  else:
   for u in [0,.57]:rect(x-w/2+u*w,y-j*step,w*.43,step*.44,c)
def polar(i,n,r,x=297,y=317):
 a=math.tau*i/n;return x+math.sin(a)*r,y-math.cos(a)*r
def figure(key):
 rect(46,201,503,237,light)
 if key=='gua':
  for i,t in enumerate('乾兑离震巽坎艮坤'):
   x=112+i%4*124;y=256+i//4*111
   trig(x,y,format(7-i,'03b'),68,15);mid(x,y+32,str(i+1)+'  '+t+'  /  '+'天泽火雷风水山地'[i]+' · '+'金金火木木水土土'[i],12)
 elif key=='cycle':
  pts=[polar(i,5,94,222,327) for i in range(5)]
  for inc,c in [(2,red),(1,ink)]:
   for i,(x,y) in enumerate(pts):
    u,v=pts[(i+inc)%5];r=22/math.hypot(u-x,v-y)
    arrow((x+(u-x)*r,y+(v-y)*r),(u-(u-x)*r,v-(v-y)*r),c,1.35)
  for i,(x,y) in enumerate(pts):circle(x,y,18,None,ink);mid(x,y+6,'木火土金水'[i],16,paper)
  for j,(s,t) in enumerate([('相生','顺走一格'),('相克','跨过一格')]):
   y=279+j*69;arrow((366,y),(415,y),[ink,red][j]);text(430,y+5,s,15,[ink,red][j]);text(366,y+26,t,12,grey)
 elif key=='hex17':
  for j,t in enumerate(['①  乾一 ＋ 艮七 ＝ 8','②  8 ÷ 6 ＝ 1 余 2','③  从下数第 2 爻']):
   a=133+j*166;rect(a-78,208,156,29,paper);mid(a,227,t,12,jade if not j else red)
  for x,b,name in [(178,'001111','本卦   上乾下艮'),(412,'011111','变卦   上乾下巽')]:
   trig(x,374,b,96,24,2);mid(x,416,name,12)
   for i in range(6):mid(x-63,383-i*24,str(i+1),11,red if i==1 else grey)
  arrow((88,382),(88,252),jade)
  for y,t in [(282,'上乾 · 体'),(357,'下艮 · 用')]:text(236,y,t,10,jade)
  stroke((106,319),(480,319),line,.8)
  arrow((285,355),(328,355));mid(305,341,'阴变阳',10,red)
  mid(297,431,'整除时余 0，取第 6 爻。上三爻编号 4、5、6，下三爻编号 1、2、3。',10,grey)
 elif key=='mutual':
  trig(168,394,'001100',92,32,5)
  for j in range(6):mid(94,405-32*j,cn[j+1],12)
  for x,j,s in [(241,2,'下互'),(278,3,'上互')]:
   y=401-32*(j-1);p.draw_polyline([(x-9,y-75),(x,y-75),(x,y+10),(x-9,y+10)],color=red,width=2)
   u=342 if j==2 else 272;arrow((x,y-32),(348,u),red)
   trig(400,u+12,'011' if j==2 else '110');text(451,u+5,s+' · '+('巽' if j==2 else '兑'),13)
 elif key=='topics':
  table([r.split() for r in ['关系 财运 婚姻 家宅','体克用 小有所得 进展较迟 多吉','用克体 求财受阻 难成 多凶','体生用 耗费 付出较多 易有耗费','用生体 有进益 易成 大吉','比和 相和 和顺 本讲未列']],first=True)
 elif key=='months':
  matrix(['巽  辰巳/三、四月','离  午/五月','坤  未申/六、七月','震  卯/二月','上南下北/农历','兑  酉/八月','艮  丑寅/十二、正月','坎  子/十一月','乾  戌亥/九、十月'],hot=[0,7])
 elif key=='site':
  rect(252,281,92,65,ink);mid(298,317,'住宅',16,paper);arrow((298,346),(298,380))
  for j in [0,6,12]:
   p.draw_bezier((161+j,226),(101+j,282),(197+j,338),(123+j,409),color=grey,width=1.7)
  for x in [431,450]:stroke((x,228),(x,410),ink,2)
  p.draw_polyline([(211,260),(242,234),(264,249),(307,216),(336,240),(355,229),(389,260)],color=ink,width=2)
  mid(298,267,'后 · 丘陵');mid(298,408,'前 · 开阔地');mid(192,320,'左 · 流水');mid(386,320,'右 · 长道')
 elif key=='road':
  for i,t in enumerate(['分叉','丁字交会','弯道']):
   x=132+165*i;rect(x-24,239,48,36,ink);mid(x,262,'宅',13,paper);mid(x,411,t)
   if i==0:p.draw_polyline([(x-60,270),(x,343),(x+60,270)],color=grey,width=7);stroke((x,343),(x,382),grey,7)
   if i==1:stroke((x-65,312),(x+65,312),grey,7);stroke((x,312),(x,382),grey,7);arrow((x,307),(x,277))
   if i==2:p.draw_bezier((x-64,271),(x-22,371),(x+38,371),(x+64,271),color=grey,width=7)
 elif key in ['compass','branch']:
  ring='午丁未坤申庚酉辛戌乾亥壬子癸丑艮寅甲卯乙辰巽巳丙' if key=='compass' else '子丑寅卯辰巳午未申酉戌亥'
  n=len(ring);circle(297,317,84,grey)
  for i,t in enumerate(ring):
   x,y=polar(i,n,102);mid(x,y+5,t,13,red if i%(n//2)==0 else ink)
   if n==24:stroke(polar(i+.5,n,77),polar(i+.5,n,91),grey)
   elif i<6:stroke(polar(i,n,83),polar(i+6,n,83),line)
  if n==24:
   arrow((297,399),(297,237));mid(254,322,'东');mid(339,322,'西')
   text(83,312,'子山',19);text(83,339,'午向',19,red);text(435,312,'一格 15°');text(435,339,'对面 12 格')
  else:
   p.draw_polyline([polar(i,12,84) for i in (0,4,8,0)],color=red,width=2);mid(126,321,'六冲 · 直径');mid(461,321,'三合 · 三角',13,red)
 elif key=='floor':
  matrix(['东南/凶','南 · 门/吉','西南/书房 · 平','东/凶','中央/客厅 · 平','西/卫生间 · 吉','东北/卧室 · 吉','北/厨房 · 平','西北/凶'],hot=[1,5,6])
 elif key=='rooms':
  for i,t in enumerate(['卧室','厨房','卫生间']):
   x=67+161*i;p.draw_rect((x,231,x+138,377),color=ink,width=2);mid(x+69,407,t)
   rect(x+8,374,42,6,light)
   stroke((x+8,377),(x+8,335));p.draw_bezier((x+8,335),(x+30,335),(x+50,355),(x+50,377),color=grey)
   if not i:rect(x+60,240,65,96,paper);rect(x+64,245,56,15,line);mid(x+92,302,'床')
   if i==1:
    for j,l in enumerate(['水','灶']):circle(x+36+68*j,267,20,grey,paper);mid(x+36+68*j,272,l)
   if i==2:rect(x+58,239,59,5,ink);mid(x+87,265,'镜面');arrow((x+87,275),(x+87,313));p.draw_oval((x+70,320,x+104,359),color=grey,fill=paper)
 elif key=='ruler':
  for j,t in enumerate('财病离义官劫害本'):
   x=66+58*j;rect(x,242,56,41,red if not j else ink);mid(x+28,268,t,15,paper);mid(x,231,'%g'%(j*5.76),10)
  mid(530,231,'46.08',10)
  for j,t in enumerate(['财德','宝库','六合','迎福']):
   x=66+j*116;rect(x,343,114,39,rose if j==3 else paper);mid(x+57,369,t);mid(x,405,'%g'%(j*1.44),11)
  mid(530,405,'5.76',11);arrow((420,313),(420,386));text(430,331,'4.40',12,red)
  for x,u in [(66,66),(124,530)]:stroke((x,285),(u,341),grey,.6)
 elif key=='hand':
  pts=[(162,370),(162,264),(296,239),(430,264),(430,370),(296,370)]
  for x,y in pts[1:4]:p.draw_rect((x-42,y-18,x+42,392),color=line,fill=paper)
  for i,(x,y) in enumerate(pts):
   u,v=pts[(i+1)%6];arrow((x,y),(u+(x-u)*.36,v+(y-v)*.36))
  for i,(x,y) in enumerate(pts):rect(x-40,y-16,80,32,ink);mid(x,y+5,str(i+1)+'  '+six[i],13,paper)
  mid(296,422,'食指                         中指                         无名指',11)
 elif key=='count':
  for i,r in enumerate(['大安 留连 速喜 赤口 小吉','小吉 空亡 大安','大安 留连 速喜']):
   y=238+i*63;text(59,y+14,['五月','初三','寅时'][i],14)
   for j,a in enumerate(r.split()):
    x=130+80*j;rect(x,y-8,65,37,red if j==len(r.split())-1 else paper);mid(x+32,y+16,a,14,paper if j==len(r.split())-1 else ink)
    if j:arrow((x-14,y+10),(x-2,y+10),grey)
  mid(298,421,'辅助  小吉             客体  大安             主体  速喜',12)
 elif key=='liuModes':table([r.split() for r in ['盘式 月 日 时 再起','吉凶 赤口 速喜 赤口 —','寻物 小吉 大安 速喜 —','命盘 留连 速喜 小吉 大安','隔位 大安 赤口 空亡 —']],first=True)
 elif key=='pillars':
  for i,t in enumerate(['年己丑','月壬申','日丁亥','时甲辰']):
   x=133+110*i;rect(x-51,219,102,199,paper if i!=2 else ink);mid(x,252,t[0]+'柱',14,grey if i!=2 else paper)
   for j,u in enumerate(t[1:]):mid(x,318+j*65,u,35,ink if i!=2 else paper)
 elif key=='hours':
  table([['时支','时段','时支','时段']]+[[zhi[i],f'{(2*i-1)%24:02} 至 {i*2+1:02}',zhi[i+6],f'{i*2+11:02} 至 {(i*2+13)%24:02}'] for i in range(6)])
 elif key=='ten':table([r.split() for r in ['关系 同阴阳 异阴阳 丁火举例','同我 比肩 劫财 丁／丙','我生 食神 伤官 己／戊','我克 偏财 正财 辛／庚','克我 七杀 正官 癸／壬','生我 偏印 正印 乙／甲']],first=True)
 elif key=='hidden':
  h='癸 己癸辛 甲丙戊 乙 戊乙癸 丙戊庚 丁己 己丁乙 庚壬戊 辛 戊辛丁 壬甲'.split()
  table([['地支','藏干','地支','藏干']]+[[zhi[i],h[i],zhi[i+6],h[i+6]] for i in range(6)])
 elif key=='luo':matrix(['四  巽/东南 · 木','九  离/南 · 火','二  坤/西南 · 土','三  震/东 · 木','五  中/中央 · 土','七  兑/西 · 金','八  艮/东北 · 土','一  坎/北 · 水','六  乾/西北 · 金'],hot=[4])
 elif key=='xun':table([['旬首','遁干','旬空']]+[['甲'+a,b,c] for a,b,c in zip('子戌申午辰寅','戊己庚辛壬癸','戌亥 申酉 午未 辰巳 寅卯 子丑'.split())])
 elif key in ['earth','five']:
  seq='戊己庚辛壬癸丁丙乙'
  matrix([str(n)+' 宫 /'+seq[((2 if key=='earth' else 5)-n)%9] for n in [4,9,2,3,5,7,8,1,6]],hot=[2,5,8] if key=='earth' else [4,2,5])
  if key=='five':arrow((327,301),(418,261));arrow((455,270),(455,298))
 elif key=='full':matrix(['四 六合/天英  景门/天庚  地丙','九 太阴/天芮禽  死门/天戊丁  地庚','二 腾蛇 · 马/天柱  惊门/天壬  地戊','三 白虎/天辅  杜门/天丙  地乙','五 中/寄坤/地丁','七 值符/天心  开门/天癸  地壬','八 玄武 · 空/天冲  伤门/天乙  地辛','一 九地 · 空/天任  生门/天辛  地己','六 九天/天蓬  休门/天己  地癸'],hot=[1,5])
 elif key=='transfer':
  for j,r in enumerate(['巽离坤震中兑艮坎乾','兑乾巽离中坎震坤艮']):
   x=60+j*250;mid(x+113,234,['后天方位','先天方位'][j],14);matrix(list(r),x,250,227,172,[0,2])
 elif key.startswith('face'):
  p.draw_oval((215,213,380,426),color=grey,fill=paper,width=1.4)
  for x in [260,335]:
   p.draw_bezier((x-24,296),(x-14,290),(x+8,289),(x+24,296),color=ink,width=3);p.draw_oval((x-19,305,x+19,317),color=ink);circle(x,311,4,ink,ink)
  p.draw_polyline([(298,316),(290,348),(304,348)],color=grey);stroke((279,377),(316,377))
  tags=[('官禄宫',298,253,0,232),('迁移宫',360,266,1,245),('福德宫',253,265,0,270),('命宫',298,296,1,278),('兄弟宫',248,293,0,307)] if key=='face1' else [('疾厄宫',298,312,0,249),('夫妻宫',360,309,1,275),('子女宫',255,327,0,340),('财帛宫',299,342,1,348),('交友宫',344,375,1,396)]
  for label,x,y,right,h in tags:
   a=421 if right else 173;circle(x,y,4,red,red);stroke((x,y),(a,h),red);mid(a+(40 if right else -40),h+4,label,13,red)
 else:raise ValueError(key)


six='大安 留连 速喜 赤口 小吉 空亡'.split()
zhi='子丑寅卯辰巳午未申酉戌亥'
def sections(rows,y,bottom=769):
 for n in [13.5,13,12.5,12,11.5,11]:
  step=n*1.65;used=sum(25+len(lines(t,n))*step for h,t in rows)
  if used<=bottom-y:break
 assert used<bottom-y+5,(len(d),used,y,rows[0])
 gap=min(30,(bottom-y-used)/max(len(rows)-1,1))
 for i,(h,t) in enumerate(rows):
  text(49,y,h,14.5,jade,m=490);y=para(t,y+25,n)+gap
# Miniature diagrams in the margin. All drawing units are PDF points.
plates=load('plates.json')
bits=dict(zip('乾兑离震巽坎艮坤','111 110 101 100 011 010 001 000'.split()))
jade=C('262423');mist=C('f6f3ee')
def mini(code,x,y,hh):
 kind,s=code[0],code[1:]
 h=min(102,hh-5);u=min(1,h/87)
 rect(x-69,y-h/2,138,h,mist)
 def label(a):mid(x,y+h/2-6,a,9.7,jade,132)
 def mark(cx,cy,t,w=35,hot=False):
  rect(cx-w/2,cy-9,w,18,red if hot else paper)
  mid(cx,cy+3.7,t,10.4,paper if hot else ink,w-3)
 if kind=='扇':
  for dx,dy,t in [(0,-32,'南'),(27,-16,'西南')]:
   arrow((x-12,y+15),(x-12+dx,y+15+dy));mid(x-12+dx,y+6+dy,t,10)
  label('南起向西转 45°');return
 if kind=='形':
  for i in [-1,1]:
   a=x+i*24
   if s=='缝':rect(a-17,y-25,34,43,jade)
   if s=='弧':stroke((a,y+13),(x,y+23),jade,3)
  if s=='弧':p.draw_bezier((x-50,y-17),(x-25,y+18),(x+25,y+18),(x+50,y-17),color=jade,width=3);rect(x-6,y-16,12,12,red)
  if s=='缝':arrow((x,y-23),(x,y+14))
  label('两楼之间' if s=='缝' else '标出弯道内侧');return
 if kind=='余':
  for j in range(8):
   a=x-49+j*14;circle(a,y,5,None,jade if j<6 else red);mid(a,y+3,str(j+1),8,paper)
  mid(x,y-15,'1 + 7 = 8',13);label('一整组六爻   余二');return
 if kind=='列':
  for j,t in enumerate('乾艮巽乾巽'):
   a=x+25*(j-2);trig(a,y+3,bits[t],20,8);mid(a,y+19,t,10);mid(a,y-22,'体用互互变'[j],10,jade)
  return

 if kind in '宫地宅':
  if s=='路':
   rect(x-55,y-22,110,9,paper);rect(x-5,y-22,10,49,paper)
   rect(x-17,y-36,34,14,jade);arrow((x,y+17),(x,y-19));label('交点与门分开标');return
  nums='492357816';names={'位':'东南 南 西南 东 中 西 东北 北 西北','吉':'凶 吉 平 凶 平 吉 吉 平 凶','房':'— 门 书房 — 客厅 卫 卧室 厨房 —','门':'巽 门 坤 震 中 兑 艮 坎 乾','缺':'缺 南 西南 东 中 西 东北 北 西北'}
  size=min(22,(h-17)/3)
  for j,a in enumerate(nums):
   cx=x+33*(j%3-1);cy=y-7+size*(j//3-1)
   t=names[s].split()[j] if kind=='宅' else a+('丙庚戊乙丁壬辛己癸'[j] if kind=='地' else '')
   hot=a in s if kind!='宅' else t in ['缺','门','吉']
   rect(cx-16,cy-size/2,32,size-1,red if hot else paper)
   mid(cx,cy+3,t,min(11,size*.77),paper if hot else ink,30)
  label({'位':'上南下北','吉':'子山午向','房':'按区落房间','门':'向门外看','缺':'东南缺角'}[s] if kind=='宅' else ('地盘  ' if kind=='地' else '宫位  ')+' → '.join(s));return
 if kind in '卦爻互':
  if kind=='卦':
   step=min(54,130/len(s))
   for j,t in enumerate(s):
    a=x+step*(j-(len(s)-1)/2);trig(a,y+4,bits[t],step*.77,8*u);mid(a,y+20*u,t,10.3,red if j==0 else ink)
   return
  b=bits[s[1]]+bits[s[0]]
  for i in range(6):
   cy=y+11*u-i*7.5*u
   for j in range(2 if kind=='互' else 1):
    a=x-25+j*52 if kind=='互' else x+6
    chosen=(1+j<=i<=3+j) if kind=='互' else str(i+1) in s[2:]
    if chosen:rect(a-29,cy-5,11,11,red)
    mid(a-23,cy+4,str(i+1),8.7,paper if chosen else grey)
    for dx,w in ([(-16,32)] if b[i]=='1' else [(-16,13),(3,13)]):rect(a+dx,cy,w,3,red if chosen else grey)
  label('下互  234     上互  345' if kind=='互' else '上'+s[0]+'  下'+s[1]+'   标'+s[2:]);return
 if kind=='掌':
  centers=[(-36,0),(-36,-21),(0,-21),(36,-21),(36,0),(0,0)]
  for j,(dx,dy) in enumerate(centers):
   k=str(j+1);a=x+dx;cy=y+(dy+2)*u
   rect(a-17,cy-9*u,34,18*u,red if k==s[-1] else ink if k in s else paper)
   mid(a,cy+3,['大安','留连','速喜','赤口','小吉','空亡'][j],min(10,13*u),paper if k in s else ink)
  label(' → '.join('安留速赤吉空'[int(i)-1] for i in s));return
 if kind=='向' or kind=='支' or s.startswith('时'):
  ring='午丁未坤申庚酉辛戌乾亥壬子癸丑艮寅甲卯乙辰巽巳丙' if kind=='向' else '午未申酉戌亥子丑寅卯辰巳'
  t=s[0] if kind in '向支' else kind
  k=ring.index(t);r=min(29,(h-25)/2);cy=y-7
  circle(x,cy,r,jade)
  for i in range(len(ring)):
   a=math.tau*i/len(ring)
   stroke((x+(r-3)*math.sin(a),cy-(r-3)*math.cos(a)),(x+r*math.sin(a),cy-r*math.cos(a)),grey,.6)
  if kind=='向':
   a=math.tau*k/24;dx=math.sin(a)*r;dy=-math.cos(a)*r
   arrow((x-dx,cy-dy),(x+dx,cy+dy));label(ring[(k+12)%24]+'山  ·  '+t+'向')
  else:
   seq=[ring[(k+j*(-1 if s.endswith('-') else 1))%12] for j in range(3)]
   for j,g in enumerate(seq):
    a=math.tau*ring.index(g)/12;cx=x+r*math.sin(a);b=cy-r*math.cos(a)
    circle(cx,b,6.3,None,red if not j else paper);mid(cx,b+3,g,9,paper if not j else ink)
   label(' → '.join(seq) if kind=='支' else t+'时  ·  第'+s[1:]+'位')
  mid(x,cy+4,t,12,jade);return
 if kind=='柱':
  for j in range(4):
   a=x+(j-1.5)*30;rect(a-14,y-27*u,28,54*u,red if int(s[-1])==j+1 else paper)
   for l,g in enumerate('年月日时'[j]+s[2*j:2*j+2]):mid(a,y+(l-1)*16*u+4,g,11,paper if int(s[-1])==j+1 else ink)
  return
 if kind=='尺':
  for j,t in enumerate('财病离义官劫害本'):
   a=x-60+j*15;mid(a+7,y-8,t,10,red if int(s)==j+1 else ink)
   for b in range(4):rect(a+3.7*b,y-3,3.1,13 if not b else 9,red if int(s)==j+1 else jade)
  label('每区  4 × 1.44 cm');return
 if kind=='面':
  cy=y-6
  p.draw_oval(z.Rect(x-22*u,cy-31*u,x+22*u,cy+31*u),color=jade,width=1)
  for a in [-1,1]:
   for b in [-8,-3]:stroke((x+4*a*u,cy+b*u),(x+15*a*u,cy+(b-1)*u),ink,1)
  stroke((x,cy-1),(x,cy+9*u),grey);stroke((x-6*u,cy+15*u),(x+6*u,cy+15*u),grey)
  a,b={'眉':(10,-8),'眼':(16,-3),'鼻':(0,4),'中':(0,-9),'额':(12,-20),'颊':(13,15)}[s]
  for j in set([a,-a]):circle(x+j*u,cy+b*u,3,red,red)
  label({'眉':'双眉','眼':'眼尾','鼻':'鼻梁','中':'眉间','额':'额侧','颊':'下颊'}[s]);return
 if kind=='生':
  for j,t in enumerate([s[0],s[-1]]):
   a=x+40*(2*j-1);circle(a,y,15,None,jade if j==0 else red);mid(a,y+5,t,14,paper)
  arrow((x-22,y+5),(x+22,y+5));mid(x,y-3,s[1],12,ink);return
 if kind=='算':
  l,r=s.split('/');mid(x,y-8,l,13,ink,126);mid(x,y+15,r,12,red,125);return
 if kind=='链':
  if s in ['己丙寅壬申','丁庚子甲辰','甲甲子庚午']:parts=[s[0],s[1:3],s[3:]]
  elif s in ['24丁亥','庚子甲辰','甲申乙酉','壬子癸亥','值符统领','开门开创','天心机智','癸壬变化','庚子正财']:parts=[s[:2],s[2:]]
  elif s=='年份减三余数':parts=['年','减三','取余']
  elif s=='甲己合土':parts=['甲己','合土']
  elif s=='太阴丁转机':parts=['太阴','丁','转机']
  elif s=='甲申四丁亥':parts=['甲申','第4','丁亥']
  elif s=='壬戌九甲寅':parts=['壬戌','第9','甲寅']
  else:parts=[s[0],s[1],s[2:]]
  for j,t in enumerate(parts):
   a=x+(j-(len(parts)-1)/2)*46
   mark(a,y,t,32,j==len(parts)-1)
   if j:arrow((a-29,y),(a-18,y),jade,1)
  return
 if kind in '日历':mid(x,y+4,'起问时刻' if kind=='日' else s,12,jade);return
 raise ValueError(code)

def illustrated(title,rows,top,bottom=780):
 codes=plates.get(title)
 if not codes:return sections(rows,top+18,bottom)
 assert len(rows)==len(codes),(title,len(rows),codes)
 for n in [13,12.5,12,11.7,11.4,11,10.7,10.4,10]:
  step=n*1.5
  heights=[max(68,33+step*len(lines(t,n,350))) for h,t in rows]
  if sum(heights)<=bottom-top:break
 assert sum(heights)<=bottom-top,(title,sum(heights),bottom-top)
 gap=(bottom-top-sum(heights))/len(rows)
 y=top
 for j,((h,t),height,code) in enumerate(zip(rows,heights,codes)):
  height+=gap;cy=y+height/2
  mini(code,475,cy,height-4)
  body=lines(t,n,350);ty=cy-(len(body)*step+20)/2+12
  rect(46,ty-10,2.5,11,red);text(55,ty,h,13.5,ink,m=343)
  for k,l in enumerate(body):text(46,ty+21+k*step,l,n,m=354)
  y+=height
  if j<len(rows)-1:stroke((46,y),(547,y),line,.55)


def cover(v):
 pg(None,ink)
 for i in range(6):
  pts=[(0,842)]+[(x,543+i*42+32*math.sin(x/83+i)+11*math.sin(x/23+i)+5*math.sin(x/9)+2*math.cos(x/2)) for x in range(596)]+[(595,842)]
  p.draw_polyline(pts,color=None,fill=C(['29292c','343436','414143','514e4c','625e59','726b65'][i]))
 stroke((49,73),(546,73),grey)
 text(49,57,'白 静 羽   /   传 统 文 化 课 程',11,light);text(546,57,'图 解 本     3.3.5',11,light,0,1)
 for r in [53,69,105,130,138]:circle(297,258,r,C("c19c68") if r==130 else grey)
 for i in range(96):stroke(polar(i,96,121 if i%4 else 114,297,258),polar(i,96,129,297,258),light,.55)
 for i,b in enumerate(['101','000','110','111','010','001','100','011']):
  for j,val in enumerate(b):
   x,y=polar(i,8,78+8*j,297,258);a=math.tau*i/8
   for l,r in ([(-17,17)] if val=='1' else [(-17,-3),(3,17)]):
    stroke((x+l*math.cos(a),y+l*math.sin(a)),(x+r*math.cos(a),y+r*math.sin(a)),paper,4)
 circle(297,258,42,light,light)
 p.draw_sector((297,258),(297,216),180,color=None,fill=ink)
 for y,c,cc in [(237,ink,paper),(279,light,ink)]:circle(297,y,21,None,c);circle(297,y,5,None,cc)
 text(297,483,'观 象 笔 记',58,paper,1,.5);mid(297,539,'六 卷 合 订    /    从 基 础 到 课 例' if not v else '卷'+cn[v]+'     /     '+vol[v],19,light)
 rect(279,603,36,58,red);p.draw_rect(z.Rect(281,605,313,659),color=paper,width=.6);mid(297,627,'研',16,paper);mid(297,650,'习',16,paper)
 mid(297,790,'课 程 讲 义      ·      图 形 推 演      ·      逐 步 复 算',11,paper);jump(0,0,595,842,'contents')
def readpage(v,title,ref,rows):
 pg(vol[v]);heading(title,ref)
 if title.startswith('隔位盘的三十'):
  table([['双／单','大安','留连','速喜','赤口','小吉','空亡']]+[[h.split('／')[0].strip()]+t.split('／') for h,t in rows[2:8]],46,151,502,223,True,11.5,True)
  text(47,394,'前三行见 P71，后三行见 P72。先找左侧的双位，再看顶部单独的一位。',11,grey)
  illustrated(title,rows[:2]+rows[-1:],410)
 else:illustrated(title,rows,145)
def extra(v):
 if v==2:
  ring='壬子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥'
  for off in [0,12]:
   pg(vol[v]);heading('二十四山向速查  /  '+('上' if not off else '下'),['P37–39','P40–42'][off//12])
   para('先找到左栏的山和向，再横读九个方位。每行的第一个字为山，第二个字为向。例如子午表示子山午向。',159)
   table([['山向','东南','南','西南','东','中','西','东北','北','西北']]+[[ring[i]+ring[(i+12)%24]]+rooms[i] for i in range(off,off+12)],48,223,501,448,True,12,True)
   para('表格按上南下北的九宫逐行展开。若手上图纸是上北下南，可先将图旋转半周，再对照方位字复核。',717)
  pg(vol[v]);heading('三十二小格，按余量查名称','P50–51')
  marks='财德 宝库 六合 迎福 退财 公事 牢执 孤寡 长库 劫财 官鬼 失脱 添丁 益利 贵子 大吉 顺科 横财 进益 富贵 死别 退口 离乡 财失 灾至 死绝 病临 口舌 财至 登科 进宝 兴旺'.split()
  table([['大区','起点 / 厘米','第一格','第二格','第三格','第四格']]+[[t,'%.2f'%(i*5.76)]+marks[4*i:4*i+4] for i,t in enumerate('财病离义官劫害本')],48,163,499,310,True,12,True)
  illustrated('三十二小格，按余量查名称',[('由区名反算尺寸','以本区的进宝为例，起点为 40.32。第三格须再加两格，即 43.20 起，到 44.64 前。再加整轮 46.08，得到 89.28 起到 90.72 前。'),('原课中的家具示例','入户门和客厅提到迎福、横财、财至、大吉。主卧门窗与床头柜提到财至、进宝、兴旺、六合。儿童房学习桌一例还提到登科、贵子和益利。这里只解释传统尺面用语。')],492)
 if v==3:
  pg(vol[v]);heading('寻物盘怎么查日加时','P60–61')
  para('左边固定日的落点，上面固定时的落点。两者相交的格子是口诀的简记。口诀本身不能确认物品的真实位置。',162)
  table([['日／时']+six]+[[a]+lost[i] for i,a in enumerate(six)],46,208,504,231,True,11,True)
  illustrated('寻物盘怎么查日加时',[('先查大安加速喜','从左栏大安横向走到上方速喜这一列，读到当日可见。这里的日、时是前面数出来的六神名称，并非日号与钟点。'),('交换两项试一次','把行换成速喜，列换成大安，读到仍在家中。两个符号相同而顺序不同，查到的句子也会改变。日时重合时按主体单项读。')],452)
 if v==4:
  pg(vol[v]);heading('五虎遁与五鼠遁，起点差在哪里','P84–85 / P139–140')
  para('两张表的第一列完全相同。要查月柱，就用年干选行；要查时柱，就用日干选行。选行后沿着干支序列向前走。',164)
  table([['天干分组','按年干起寅月','按日干起子时']]+[list(r) for r in zip('甲己 乙庚 丙辛 丁壬 戊癸'.split(),'丙寅 戊寅 庚寅 壬寅 甲寅'.split(),'甲子 丙子 戊子 庚子 壬子'.split())],47,223,501,216)
  illustrated('五虎遁与五鼠遁，起点差在哪里',[('年干己，起丙寅','示例给定月支申。自丙寅起，顺排丁卯、戊辰、己巳、庚午、辛未、壬申。走六步停在申，得壬申月。此表解决月干，不能单凭它确定月支的节气分界。'),('日干丁，起庚子','回到左栏，换成丁壬这一组。庚子、辛丑、壬寅、癸卯、甲辰。七点半是辰时，读到甲辰。'),('练习','换成甲日午时。甲日从甲子起，到午时共走六步。甲乙丙丁戊己庚，故为庚午。')],452)
  pg(vol[v]);heading('六十甲子，按序号找干支','P84–85 / P138')
  table([['旬首']+[str(i) for i in range(1,11)]]+[['甲'+zhi[o%12]]+['甲乙丙丁戊己庚辛壬癸'[j]+zhi[(o+j)%12] for j in range(10)] for o in range(0,60,10)],46,167,506,260,True,11.5,True)
  illustrated('六十甲子，按序号找干支',[('第 24 位怎样查','先扣去前两行的二十位。在第三行找第四列，得到丁亥。这就是 P85 原例算出序号之后的查表步骤。'),('倒过来找旬首','若时柱是壬戌，先到第九列找壬。沿着这一列找到壬戌，再向左读行首，得到甲寅。壬戌在六十甲子中列第五十九位。'),('计数从一开始','首项甲子记一。第十项是癸酉，第十一项回到甲干，支却已经走到戌。整除六十时用末项癸亥，不另设第零格。')],438)
def manual(v,stage):
 for l in read('handbook.txt').splitlines():
  vi,r,title,intro,data,*tail=l.split('|')
  if int(vi)!=v or (r if r in ['起步','自测'] else '补表')!=stage:continue
  rows=[s.split() for s in data.split(';')]
  assert len(set(map(len,rows)))==1 and len(tail)==6,title
  pg(vol[v]);heading(title,r);toc.append([2,title,len(d)])
  targets=re.findall(r'P(\d+)',r)
  if targets:
   n=int(targets[-1] if r.startswith('P58、P61') else targets[0])
   stamp=re.search(r'(\d+):(\d+)',r);sec=int(stamp[1])*60+int(stamp[2]) if stamp else 0
   p.insert_link({'kind':2,'from':z.Rect(42,66,375,93),'uri':f'https://www.bilibili.com/video/BV1kK4y1Y7n3/?p={n}&t={sec}'})
  end=para(intro,157,12.5)
  y=max(185,end);ht=min(220,max(114,len(rows)*27))
  table(rows,47,y,502,ht,True,12 if len(rows[0])<8 else 11,True)
  illustrated(title,list(zip(tail[::2],tail[1::2])),y+ht+8)
def revision(v):
 for l in read('guides.txt').splitlines():
  vi,title,*tail=l.split('|')
  if int(vi)!=v:continue
  pg(vol[v]);heading(title,'分卷复习与自测');toc.append([2,title,len(d)])
  illustrated(title,list(zip(tail[::2],tail[1::2])),144)
def build(ids,whole):
 global d,links,toc,p
 d=z.open();links=[];toc=[];targets={'contents':1};contents=[];index=[]
 cover(0 if whole else ids[0]);pg('目录');toc.append([1,'阅读目录',2])
 for v in ids:
  name=vol[v];first=len(d);targets[v]=first;contents.append((v,first));toc.append([1,name,first+1])
  if v:pg(name)
  a=len(d)
  manual(v,"起步")
  for row in chapters:
   if int(row[0])!=v:continue
   _,ref,title,lead,key,*rest=row;pg(name);heading(title,ref)
   n=13 if len(lines(lead,13))<=2 else 12
   assert para(lead,157,n)<208,(title,lead)
   figure(key);illustrated(title,list(zip(rest[::2],rest[1::2])),445)
   toc.append([2,title,len(d)])
  before=len(d);extra(v)
  for number in range(before,len(d)):
   title=next(span['text'] for block in d[number].get_text('dict')['blocks'] for row in block.get('lines',[]) for span in row['spans'] if span['size']>19)
   toc.append([2,title,number+1])
  manual(v,"补表")
  b=len(d)
  for vi,t,r,rows in examples:
   if vi==v:readpage(v,t,r,rows);toc.append([2,t,len(d)])
  manual(v,"自测")
  if not v:continue
  revision(v)
  c=len(d)
  keys=[q for q in courses if lo[v]<=int(q)<=hi[v]]
  per=math.ceil(len(keys)/math.ceil(len(keys)/9))
  for start in range(0,len(keys),per):
   pg(name);heading('原课索引   /   '+str(1+start//per),'点击题名从头播放，点击右侧时间回看对应片段')
   for i,q in enumerate(keys[start:start+per]):
    t,times,note=courses[q];y=155+i*min(89,628/per);text(48,y,'P'+q,10,red);text(95,y,t,12,m=318)
    uri='https://www.bilibili.com/video/BV1kK4y1Y7n3/?p='+q
    p.insert_link({'kind':2,'from':z.Rect(45,y-16,410,y+5),'uri':uri})
    for j,u in enumerate(times):
     x=427+63*j;text(x,y,'%02d:%02d'%(u//60,u%60),11,red);p.insert_link({'kind':2,'from':z.Rect(x-2,y-14,x+52,y+5),'uri':uri+'&t='+str(u)})
    size=next((u for u in [11.6,11.2,10.9,10.6,10.3,10] if len(lines(note,u))<=2),9.9)
    assert len(lines(note,size))<=2,(q,note)
    para(note,y+19,size)
    stroke((47,y+48),(548,y+48),line,.5)
  toc.append([2,'原课索引',c+1]);index.append((first,v,a,b,c))
 for first,v,a,b,c in index:
  p=d[first];heading(vol[v],'卷 '+cn[v]+'     /     本卷目录')
  for j,(title,m) in enumerate([('图解基础与速查',a),('课例与组合推演',b),('原课分集索引',c)]):
   x=47+j*170
   rect(x,151,160,85,light)
   text(x+13,175,'0'+str(j+1),11,red)
   text(x+146,175,'%03d'%(m+1),11,grey,0,1)
   stroke((x+13,185),(x+146,185),line,.65)
   text(x+13,216,title,15,ink,1)
   arrow((x+125,211),(x+145,211),red,1.2)
   jump(x,151,x+160,236,m)
  end=next((k for _,k in contents if k>first),len(d))
  for page in range(first+1,end):
   p=d[page]
   text(122,815,'本卷目录',10,red)
   links.append((page,(115,799,179,822),first))
   for k in range(6):
    rect(213+29*k,810,24,2,red if k==v-1 else line)
   text(495,815,'卷'+cn[v]+'   /   '+vol[v],10,grey,0,1)
  p=d[first]
  picks=[(t,n) for lvl,t,n in toc if lvl==2 and first+1<n<=c]
  if len(picks)>22:
   for j,(t,n) in enumerate(picks):
    count=(len(picks)+1)//2;x=47+258*(j//count);y=295+(j%count)*min(33,446/max(count-1,1))
    text(x,y,t,11.5,m=211);text(x+242,y,'%03d'%n,10,red,0,1);stroke((x,y+9),(x+242,y+9),line,.45);jump(x,y-15,x+243,y+6,n-1)
   continue
  for j,(t,n) in enumerate(picks):
   y=294+j*min(41,460/max(len(picks)-1,1));text(48,y,'%02d'%(j+1),10,grey);text(86,y,t,13,m=405);text(538,y,'%03d'%n,11,grey,0,1);stroke((48,y+10),(547,y+10),line,.5);jump(45,y-12,548,y+4,n-1)
 p=d[1];heading('从哪里开始读','观象笔记     /     阅读目录')
 para('点卷名进入分卷，点页脚「本卷目录」返回。朱色与方框标出关键位置。P 后是原课分集号，右下角是书页号。',164)
 if whole:
  rect(46,655,502,27,light)
  text(54,673,'跟练  ·  在梅花易数选「报两个数」，输入 1 和 7，先自己找动爻，再翻第 8 页。',11.3,ink)
 for j,(v,k) in enumerate(contents):
  y=247+j*59;rect(46,y-21,43,30,light);text(55,y,'附篇' if v==0 else '卷'+cn[v],12,red);text(108,y,vol[v] if v else '多法合参',18,ink,1);text(244,y,['同题对照与分歧','认爻、定体用、查应期','从门向到平面布局','从掌诀到重位组合','日主、十神与四柱','九宫、排盘与转宫','面部区域图识'][v],12,grey);text(507,y,'%03d'%(k+1),13,red,0,1);arrow((521,y-5),(542,y-5),red,1.2);stroke((46,y+17),(547,y+17),line,.5);jump(45,y-20,550,y+10,k)
 if not whole:
  sections([('第一遍只看图','先读图上的名称，再用手遮住文字，自己说一次位置和顺序。恢复记忆时，不必一次背完对应表。'),('第二遍动笔','在纸上写出每一个中间结果。答案不同时，从第一处变化开始检查。用卷首目录跳到相关课例。'),('第三遍核对出处','本卷末尾收有原课分集和时间链接。点击题名从头看，点击右侧时间跳到原片段。需要网络连接。')],355,627)
 para('据白静羽课程音频转写及课件识别整理，示意图重新绘制。原片见各卷索引。传统解释仅作文化研习，不作诊疗、投资、房屋安全或人物评价依据。',708,11.8)
 for i,r,key in links:d[i].insert_link({'kind':1,'from':z.Rect(r),'page':targets[key] if isinstance(key,str) else key,'to':z.Point(0,0)})
 d.set_toc(toc);d.set_metadata({'title':'观象笔记 · '+('图解合订本' if whole else vol[ids[0]])});d.subset_fonts() if not os.getenv('GX_DRAFT') else None
 f=out/('Guanxiang-Complete.pdf' if whole else 'Guanxiang-Vol%02d.pdf'%ids[0])
 d.save(f,garbage=4,deflate=True);d.close()
 d=z.open(f);assert not any(p.get_images() for p in d)
 print(f,len(d),sum(1 for p in d for l in p.get_links() if l['kind']==2),flush=True)
 d.close()
lo=[0,2,28,53,75,125,112];hi=[0,26,51,73,110,177,123]
build([1,2,3,4,5,6,0],True)
if not os.getenv('GX_DRAFT') and '--whole' not in sys.argv:
 for v in range(1,7):build([v],False)
