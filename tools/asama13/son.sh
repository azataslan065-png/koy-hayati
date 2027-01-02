cd /home/claude/pano; python3 - "$@" <<'P'
import sys
from PIL import Image
o=sys.argv[1];L=sys.argv[2:];n=2;I=Image.new('RGB',(1920,500*-(-len(L)//2)))
for i,x in enumerate(L):I.paste(Image.open(x+'.jpg').convert('RGB').resize((960,500)),(i%2*960,i//2*500))
I.save(o+'.jpg',quality=86)
P
