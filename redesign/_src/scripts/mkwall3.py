import json,glob,os,random
from PIL import Image
T=os.path.expanduser('~/workspace/desk-kit/archive/templates/sales/')
REC=['newyear','yearend-award','xmasparty124','marketer-pf','influencer-pf','itpublic132','itfinance128','itprivate128','mkt-launch104','mkt-ad105','mkt-beauty120','mkt-fintech121','govtask139']
UPK=['consulting-proposal','chart-collection','clean-business','growth-bizplan','policy-report','infographic-diagram','local-plan','allinone-docs10','portfolio-career']
KEYS=['itpub','itpriv','itfin','mktlaunch','mktad','mktbeauty','mktfin','marketer','influ','award','xmas','govmid','govfin','govplan','newyr','minimal','cleanbiz','allin','local','consult','policy','diagram','chart','growth','pfdev','pfcar']
# 정부과제 최종 · 사업계획서 편 첫 장
for k in ('govfin','govplan'): Image.open(f'proto/s2/{k}-0.webp').convert('RGB').resize((1920,1080),Image.LANCZOS).save(f'proto/r/{k}.jpg',quality=86)
# 표지 격자: 최근 상품만, 가운데에 송년회 실버크롬
C=REC[:6]+['up-'+UPK[0],'up-'+UPK[1],'govfin']+REC[6:9]+['yearend-chrome']+REC[9:]+['govplan']+['up-'+u for u in UPK[2:]]
json.dump(C,open('proto/g/covers.json','w'),ensure_ascii=False);print('covers',len(C),C.index('yearend-chrome'))
# 벽 1: 최근 상품 썸네일(4:3)
th=['proto/t/'+s+'.jpg' for s in REC]+sorted(glob.glob('proto/t/up-*.jpg'))+[T+'gov-final/thumb-ctee-1600x1200.png',T+'gov-plan/thumb-ctee-1600x1200.png']
th=[f for f in th if os.path.exists(f)];random.seed(5);random.shuffle(th)
A=Image.new('RGB',(8*480,-(-len(th)//8)*360),'black')
for i,f in enumerate(th):A.paste(Image.open(f).convert('RGB').resize((480,360),Image.LANCZOS),((i%8)*480,(i//8)*360))
A.save('proto/g/wall.jpg',quality=84,progressive=True);open('proto/g/wall.n','w').write(str(len(th)));print('thumbs',len(th))
# 벽 2: 최근 상품 장표(16:9), 키마다 고르게
sl=[]
for j in range(1,9):
    for k in KEYS:
        f=f'proto/s2/{k}-{j}.webp'
        if os.path.exists(f): sl.append(f)
sl=sl[:112];random.shuffle(sl)
A=Image.new('RGB',(8*512,-(-len(sl)//8)*288),'black')
for i,f in enumerate(sl):A.paste(Image.open(f).convert('RGB').resize((512,288),Image.LANCZOS),((i%8)*512,(i//8)*288))
A.save('proto/g/wall2.jpg',quality=82,progressive=True);open('proto/g/wall2.n','w').write(str(len(sl)));print('slides',len(sl),A.size)
