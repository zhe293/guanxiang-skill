from pathlib import Path as P
import re
app=P('app/app.js').read_text(encoding='utf8')
path=P('guanxiang/scripts/derive.cjs')
cli=path.read_text(encoding='utf8')
main=app[app.index(' if(v===0){',app.index('function calc(')):app.index(' else{let i=114')]
main=main.replace("$('topic').value","['人事','财运','婚姻','求名','屋舍','家宅','坟墓','天气','房宅全过程'][topic]")
main=re.sub(r"\$\('(\w+)'\)\.value",r'opts.\1',main)
assert '$(' not in main
prefix=cli[:cli.index(' if(v===0){')].replace('detail,reading,lesson}}','detail,reading:clean(reading),lesson}}')
end=cli[cli.rindex('const names='):]
if 'const topic=a.topic' not in end:
 end=end.replace(" if(method==='home'){",""" const topic=a.topic??0
 if(!Number.isInteger(topic)||topic<0||topic>({meihua:7,bazi:4,qimen:3}[method]??0))throw Error('请按单项方法选择 topic')
 if(method==='home'){""").replace('mode:2,a:','mode:2,topic,a:').replace('solar,{kind,age}','solar,{kind,age,topic,annual:a.annual}').replace('facing:face,lesson:','facing:face,...house(k),lesson:')
path.write_bytes((prefix+main+' return {...answer,steps:clean(s)}\n'+app[app.index('function qimen('):app.index('let quick=true')]+'}\n'+app[app.index('function repeatRead('):app.index('function explain(')]+end).encode())

