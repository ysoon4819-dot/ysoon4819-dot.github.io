import os,glob,subprocess,sys
from pptx import Presentation
from PIL import Image
T=os.path.expanduser('~/workspace/desk-kit/archive/templates/')
def px(folder,pick=None):
    fs=sorted(glob.glob(T+f'{folder}/판매파일/{folder}/*.pptx')) or sorted(glob.glob(T+f'{folder}/판매파일/**/*.pptx',recursive=True))
    if pick: fs=[f for f in fs if pick in f]
    return fs[0]
J={'itpub':px('IT-제안서-PPT-템플릿-공공편'),'itpriv':px('IT-제안서-PPT-템플릿-민간편'),'mktlaunch':px('마케팅-제안서-PPT-템플릿-제품출시편'),
 'mktbeauty':px('마케팅-제안서-PPT-템플릿-뷰티SNS편'),'mktfin':px('마케팅-제안서-PPT-템플릿-핀테크편'),'marketer':px('마케터-포트폴리오-PPT-템플릿-AI업무사례편'),
 'govmid':px('정부과제-PPT-템플릿-중간보고편'),'govfin':px('정부과제-PPT-템플릿-최종보고편'),'govplan':px('정부과제-PPT-템플릿-사업계획서편'),'newyr':px('2027-신년워크숍-세트','주홍'),
 'minimal':px('심플 PPT 템플릿 회의자료 프로젝트 공유용'),'cleanbiz':px('깔끔한 PPT 템플릿 비즈니스 발표용 보고용','발표'),'allin':px('회사 PPT 템플릿 실무 올인원 문서 10종','전체 126장'),
 'local':px('소상공인-사업계획서-PPT-템플릿-로컬창업편'),'consult':px('컨설팅-전략-제안서-PPT-템플릿'),'policy':px('성과보고서 PPT 템플릿 공공기관 정책사업 결과보고서'),
 'diagram':px('PPT 다이어그램 템플릿 입체 도식 인포그래픽'),'chart':px('그래프 차트 PPT 템플릿 데이터 리포트 보고서용'),'growth':px('초기창업패키지 창업도약패키지 사업계획서 PPT 템플릿'),
 'pfdev':px('개발자 포트폴리오 PPT 템플릿 AI 활용 사례편'),'pfcar':px('경력직 포트폴리오 PPT 템플릿 AI 업무 사례편')}
env=dict(os.environ,FONTCONFIG_FILE=os.path.abspath('rd/fonts.conf'));os.makedirs('rd/rc',exist_ok=True)
F=(.0,.07,.16,.26,.37,.48,.6,.72,.85)
for k,f in J.items():
    if os.path.exists(f'proto/s2/{k}-8.webp'): continue
    p=Presentation(f);N=len(p.slides);keep={min(N-1,round(N*x)) for x in F};keep=sorted(keep)
    lst=p.slides._sldIdLst
    for i,sid in reversed(list(enumerate(list(lst)))):
        if i not in keep: lst.remove(sid)
    p.save(f'rd/rc/{k}.pptx')
    subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir','rd/rc',f'rd/rc/{k}.pptx'],env=env,capture_output=True,timeout=600)
    subprocess.run(['pdftocairo','-jpeg','-scale-to','1600',f'rd/rc/{k}.pdf',f'rd/rc/{k}'])
    outs=sorted(glob.glob(f'rd/rc/{k}-*.jpg'))
    for j,o in enumerate(outs[:9]):
        Image.open(o).convert('RGB').resize((1600,900),Image.LANCZOS).save(f'proto/s2/{k}-{j}.webp',quality=80)
    print(k,N,len(outs),flush=True)
