import os,glob,json,re,subprocess
from PIL import Image
from pptx import Presentation
T=os.path.expanduser('~/workspace/desk-kit/archive/templates/')
G=os.environ['DRIVE_PRODUCTS']
# AI 스킬 · 전자책 썸네일
AI={'skill-intro':'AI스킬_서비스회사소개서','skill-report':'AI스킬_분석보고','skill-talk':'AI스킬_발표','skill-screen':'AI스킬_화면설계서','skill-bizplan':'AI스킬_IR사업계획서','skill-portfolio':'AI스킬_포트폴리오','shortform':'AI스킬_숏폼제작'}
for s,d in AI.items():
    import unicodedata as U
    dd=[x for x in os.listdir(G) if U.normalize('NFC',x)==d][0];pp=G+dd+'/'+[x for x in os.listdir(G+dd) if U.normalize('NFC',x)=='판매페이지'][0]
    f=pp+'/'+[x for x in os.listdir(pp) if U.normalize('NFC',x).startswith('썸네일.')][0]
    im=Image.open(f).convert('RGB');print(s,im.size)
    w,h=im.size
    if abs(w/h-4/3)>.03: # 4:3 이 아니면 가운데를 4:3 으로 자른다
        if w/h>4/3: nw=int(h*4/3);im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
        else: nh=int(w*3/4);im=im.crop((0,(h-nh)//2,w,(h-nh)//2+nh))
    im.resize((1200,900),Image.LANCZOS).save(f'proto/t/{s}.jpg',quality=86,progressive=True)
Image.open(glob.glob(G+'전자책_뽑히는포트폴리오/판매페이지/썸네일_크몽.png')[0] if glob.glob(G+'전자책_뽑히는포트폴리오/판매페이지/썸네일_크몽.png') else __import__('unicodedata').normalize('NFD',G+'전자책_뽑히는포트폴리오/판매페이지/썸네일_크몽.png')).convert('RGB').resize((1200,900),Image.LANCZOS).save('proto/t/ebook-pf.jpg',quality=86,progressive=True)
# 예약 상품: 업로드 대기열의 「대기」 줄
Q=open(T+'sales/업로드-대기열.md').read()
CAT={'resume5':'career','minimal-page':'presentation','clean-business':'presentation','allinone-docs10':'presentation','local-plan':'proposal','consulting-proposal':'proposal',
 'policy-report':'proposal','infographic-diagram':'presentation','chart-collection':'presentation','growth-bizplan':'proposal','portfolio-dev':'career','portfolio-career':'career'}
UP=[];env=dict(os.environ,FONTCONFIG_FILE=os.path.abspath('rd/fonts.conf'));os.makedirs('rd/up',exist_ok=True)
for line in Q.splitlines():
    c=[x.strip() for x in line.split('|')[1:-1]]
    if len(c)<9 or c[6]!='대기' or c[3] not in CAT: continue
    s=c[3];name=c[1];folder=c[2];date=c[5]
    pr=int(re.search(r'([\d,]+)원',c[8]).group(1).replace(',',''))
    doc=open(T+f'sales/{s}/판매-원고.md').read()
    summ=doc.split('## 서비스 요약')[1].split('\n## ')[0]
    lines=[re.sub(r'^[-*\d.\s]+','',l).strip() for l in summ.splitlines()[1:] if l.strip()]
    d=' '.join(l if l.endswith('.') else l+'.' for l in lines if l and not l.startswith('|'))
    det=sorted(glob.glob(T+f'sales/{s}/detail/*.png'))
    for i,f in enumerate(det):
        im=Image.open(f).convert('RGB');w,h=im.size;im=im.resize((860,round(h*860/w)),Image.LANCZOS) if w!=860 else im
        im.save(f'proto/p/up-{s}-{i+1}.jpg',quality=84,progressive=True)
    # 첫 장
    px=sorted(glob.glob(T+f'{folder}/판매파일/{folder}/*.pptx')) or sorted(glob.glob(T+f'{folder}/판매파일/**/*.pptx',recursive=True))
    n=None
    if px and not os.path.exists(f'rd/up/{s}.png'):
        p=Presentation(px[0]);sw,sh=p.slide_width,p.slide_height
        if abs(sw/sh-16/9)<.02:
            lst=p.slides._sldIdLst
            for sid in list(lst)[1:]: lst.remove(sid)
            p.save(f'rd/up/{s}.pptx')
            subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir','rd/up',f'rd/up/{s}.pptx'],env=env,capture_output=True,timeout=300)
            subprocess.run(['pdftocairo','-jpeg','-singlefile','-scale-to','1920',f'rd/up/{s}.pdf',f'rd/up/{s}'])
            if os.path.exists(f'rd/up/{s}.jpg'): os.rename(f'rd/up/{s}.jpg',f'rd/up/{s}.png')
    if os.path.exists(f'rd/up/{s}.png'):
        Image.open(f'rd/up/{s}.png').convert('RGB').resize((1920,1080),Image.LANCZOS).save(f'proto/r/up-{s}.jpg',quality=86,progressive=True);n=True
    UP.append({'s':'up-'+s,'c':CAT[s],'t':name,'u':'','pr':pr,'nv':'','lp':'','k':'','inc':[],'o':0,'r':'16:9','pv':len(det),'d':d,'up':date,'first':bool(n)})
    print(s,date,pr,len(det),bool(n),len(px),d[:60])
json.dump(UP,open('proto/up.json','w'),ensure_ascii=False)
