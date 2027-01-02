import urllib.request,os,concurrent.futures as cf
N=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];I={'acoustic_guitar_nylon':(40,84),'flute':(60,91),'clarinet':(50,84),'cello':(36,67),'string_ensemble_1':(43,84),'pizzicato_strings':(43,84),'music_box':(60,96),'orchestral_harp':(36,91),'banjo':(48,84),'acoustic_bass':(28,55),'celesta':(60,96),'dulcimer':(48,86)}
def g(a):
    i,m=a;n=N[m%12]+str(m//12-1);p=f'nota/{i}_{m}.mp3'
    if not os.path.exists(p):
        try:urllib.request.urlretrieve(f'https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/{i}-mp3/{n}.mp3',p)
        except Exception as e:print(i,n,e)
with cf.ThreadPoolExecutor(12) as e:list(e.map(g,[(i,m) for i,(a,b) in I.items() for m in range(a,b+1)]))
print(len(os.listdir('nota')))
