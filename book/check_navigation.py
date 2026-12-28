from pathlib import Path as P
import fitz,sys
files=sorted(P(sys.argv[1] if len(sys.argv)>1 else 'dist').glob('Guanxiang-*.pdf'))
assert len(files)==7,'Expected the complete edition and six volumes'
for f in files:
 d=fitz.open(f)
 toc=d.get_toc()
 starts=[n-1 for level,t,n in toc if level==1 and n>2]
 def links(i):return [a['page'] for a in d[i].get_links() if a['kind']==1]
 assert links(0)==[1]
 assert links(1)==[1]+starts,(f,links(1),starts)
 for i,start in enumerate(starts):
  end=starts[i+1] if i+1<len(starts) else len(d)
  if toc and any(t=="合参" and n==start+1 for level,t,n in toc if level==1):continue
  labels=[n-1 for l,t,n in toc if l==2 and start<n-1<end]
  a=links(start)
  assert a[0]==1 and a[1]==start+1 and a[3]==labels[-1] and a[4:]==labels[:-1],(f,start,a,labels)
  assert a[2] in labels
  for k in range(start+1,end):assert links(k)==[1,start],(k,links(k))
 assert len(links(-1))<=2
 print(f.name,'OK',sum(len(links(i)) for i in range(len(d))))
