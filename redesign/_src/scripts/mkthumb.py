import os,glob,json,unicodedata
from PIL import Image
G=os.environ['DRIVE_PRODUCTS']
SA=os.path.expanduser('~/workspace/desk-kit/archive/templates/sales/')
ns={};exec(open('rd/render.py').read().split('PICK=')[0],ns);M=ns['M']
n=lambda s:unicodedata.normalize('NFC',s)
dirs={n(d):d for d in os.listdir(G)}
# 이름이 바뀐 상품 폴더
ALT={'marketer-pf':'마케터 포트폴리오 PPT 템플릿 AI 업무 사례편','mkt-beauty120':'마케팅 제안서 PPT 템플릿 뷰티 SNS 편','mkt-fintech121':'마케팅 제안서 PPT 템플릿 핀테크편',
 'yearend-award':'송년회 종무식 연말 시상식 행사 PPT 템플릿 상장','pm164':'기획자 · PM 포트폴리오 PPT 템플릿','pm-bundle':'포트폴리오 전자책','influencer-pf':'인플루언서'}
def best(folder):
    fs=glob.glob(folder+'/판매페이지/썸네일*')
    fs=[f for f in fs if '정사각' not in f]
    if not fs: return None
    return max(fs,key=lambda f:Image.open(f).size[0])
os.makedirs('proto/t',exist_ok=True);out={}
for s,d in M.items():
    cand=[dirs[k] for k in dirs if k==n(d)]+[dirs[k] for k in dirs if s in ALT and n(ALT[s]) in k]
    f=None
    for c in cand:
        f=best(G+c)
        if f: break
    out[s]=f
UP={'resume5':'resume5','minimal-page':'minimal-page','clean-business':'clean-business','allinone-docs10':'allinone-docs10','local-plan':'local-plan','consulting-proposal':'consulting-proposal',
 'policy-report':'policy-report','infographic-diagram':'infographic-diagram','chart-collection':'chart-collection','growth-bizplan':'growth-bizplan','portfolio-dev':'portfolio-dev','portfolio-career':'portfolio-career'}
for s,d in UP.items(): out['up-'+s]=SA+d+'/thumb-ctee-1600x1200.png' if os.path.exists(SA+d+'/thumb-ctee-1600x1200.png') else None
for s,f in out.items():
    if not f: print('없음',s);continue
    im=Image.open(f).convert('RGB');w,h=im.size
    im=im.resize((1200,900),Image.LANCZOS) if abs(w/h-4/3)<.02 else im
    im.save(f'proto/t/{s}.jpg',quality=86,progressive=True)
print({k:(Image.open(v).size if v else None) for k,v in out.items()})
