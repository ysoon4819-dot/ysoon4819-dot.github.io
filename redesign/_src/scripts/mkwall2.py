import json,glob,os,random
from PIL import Image,ImageFilter,ImageDraw
P=json.load(open('proto/products.json'));AI={p['s'] for p in P if p.get('c')=='ai-skill'}
SL=[s for s in json.load(open('proto/g/covers.v18.json')) if s not in AI and s!='ebook-pf']
json.dump(SL,open('proto/g/covers.json','w'),ensure_ascii=False)
# 벽: 4:3 썸네일. 대기열 상품을 먼저, 판매 중 상품을 뒤에 넣고 섞는다
up=sorted(glob.glob('proto/t/up-*.jpg'));sale=[f for f in sorted(glob.glob('proto/t/*.jpg')) if '/up-' not in f and os.path.basename(f)[:-4] not in AI]
fs=up+sale;random.seed(5);random.shuffle(fs)
C,TW,TH=8,480,360;R=-(-len(fs)//C);A=Image.new('RGB',(C*TW,R*TH),'black')
for i,f in enumerate(fs):A.paste(Image.open(f).convert('RGB').resize((TW,TH),Image.LANCZOS),((i%C)*TW,(i//C)*TH))
A.save('proto/g/wall.jpg',quality=84,progressive=True);open('proto/g/wall.n','w').write(str(len(fs)))
# 화면에서 번지는 빛: 장표를 크게 흐리고 가장자리를 어둡게
for k in ('night','silver','ice'):
    im=Image.open(f'proto/g2/c-{k}.jpg').convert('RGB').resize((256,144)).filter(ImageFilter.GaussianBlur(14))
    cv=Image.new('RGB',(512,384),'black');cv.paste(im,(128,120))
    cv=cv.filter(ImageFilter.GaussianBlur(34))
    m=Image.new('L',(512,384),0);ImageDraw.Draw(m).ellipse((40,30,472,354),fill=255);m=m.filter(ImageFilter.GaussianBlur(60))
    Image.composite(cv,Image.new('RGB',cv.size,'black'),m).save(f'proto/g2/h-{k}.jpg',quality=88)
print(len(SL),len(fs),len(up),A.size)
