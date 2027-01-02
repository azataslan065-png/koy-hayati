import csv,re,urllib.request,os,collections,concurrent.futures as cf
lic=open('LIC',encoding='utf8').read();L={}
for m in re.finditer(r'- \[(\S+?)\.ogg\]: clip derived from (.*?) \((http\S+?)\) by (.*?) \[(.*?)\]',lic):L[m[1]]=(m[2],m[3],m[4],m[5])
W=['dog','rooster','cow','hen','sheep','rain','crickets','chirping_birds','wind','pouring_water','thunderstorm','insects','crackling_fire','engine','footsteps','church_bells','water_drops','frog','crow','train']
say=collections.Counter();D=[]
for r in csv.DictReader(open('esc50.csv')):
    k=r['filename'].rsplit('-',1)[0]
    if r['category'] in W and k in L and L[k][3] in('CC0','CC-BY') and say[r['category']]<18:say[r['category']]+=1;D.append((r['category'],r['filename'],*L[k]))
print(say,set(v[3] for v in L.values()))
def g(d):
    p='esc/'+d[1]
    if not os.path.exists(p):urllib.request.urlretrieve('https://raw.githubusercontent.com/karolpiczak/ESC-50/master/audio/'+d[1],p)
with cf.ThreadPoolExecutor(8) as e:list(e.map(g,D))
import json;json.dump(D,open('sec.json','w'),ensure_ascii=False)
