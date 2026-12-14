import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const stg=document.getElementById('stg'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,ST=window.ScrollTrigger,PR=window.PR_||[];
let glOK=false;try{const c=document.createElement('canvas');glOK=!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){}
if(!glOK||RM||!ST){stg.classList.add('nogl')}else{try{init()}catch(e){console.error(e);stg.classList.add('nogl')}}
function init(){
const cv=document.getElementById('gl'),box=stg.querySelector('.stg-in');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.setClearColor(0x000000,1);R.localClippingEnabled=true;
const S=new THREE.Scene();S.fog=new THREE.Fog(0x000000,10,40);
const cam=new THREE.PerspectiveCamera(35,1,.1,200);
const TL=new THREE.TextureLoader(),AN=R.capabilities.getMaxAnisotropy();
let pending=0;const tex=u=>{pending++;const t=TL.load(u,()=>{pending--;dirty=true});t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=AN;return t};
const W=3.2,H=1.8,TAN=Math.tan(THREE.MathUtils.degToRad(17.5));
const geo=(cols,rows,i,w=W)=>{const g=new THREE.PlaneGeometry(w,H);if(cols){const c=i%cols,r=Math.floor(i/cols),e=.002,uv=g.attributes.uv;
  for(let k=0;k<uv.count;k++){const u=e+uv.getX(k)*(1-2*e),v=e+uv.getY(k)*(1-2*e);uv.setXY(k,(c+u)/cols,(rows-r-1+v)/rows)}}return g};
const mat=(map,o={})=>new THREE.MeshBasicMaterial({map,transparent:true,toneMapped:false,...o});
const rnd=(s=>()=>(s=Math.imul(s^s>>>15,1|s)+(s+=0x6D2B79F5|0)|0,((s^s>>>14)>>>0)/4294967296))(7);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),lerp=(a,b,t)=>a+(b-a)*t;
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,oc=t=>1-Math.pow(1-t,3);
/* 표지 49종 */
const SL=/*COVERS*/[],NC=SL.length,CR=Math.ceil(NC/6),cov=tex('g/covers.jpg'),HERO=SL.indexOf('yearend-chrome');
const covers=SL.map((s,i)=>{const m=new THREE.Mesh(geo(6,CR,i),mat(cov));S.add(m);m.userData={ph:rnd()*6.28};return m});
/* 원통 벽: 표지와 상품 썸네일(판매 중 · 올릴 예정)을 섞어 카메라 둘레에 붙인다 */
const NW=/*WALLN*/0,wt=NW?tex('g/wall.jpg'):null,WR=Math.ceil(NW/8);
const walls=Array.from({length:NW},(_,i)=>{const m=new THREE.Mesh(geo(8,WR,i,H*4/3),mat(wt));S.add(m);m.userData={ph:rnd()*6.28};return m});
const NW2=/*WALLN2*/0,wt2=NW2?tex('g/wall2.jpg'):null,WR2=Math.ceil(NW2/8);
const walls2=Array.from({length:NW2},(_,i)=>{const m=new THREE.Mesh(geo(8,WR2,i),mat(wt2));S.add(m);m.userData={ph:rnd()*6.28};return m});walls.push(...walls2);
const ALL=[...covers,...walls];{const ord=ALL.map((_,i)=>i);for(let i=ord.length-1;i>0;i--){const k=Math.floor(rnd()*(i+1));[ord[i],ord[k]]=[ord[k],ord[i]]}
  const RW=5,COLS=Math.ceil(ALL.length/RW);ord.forEach((ix,k)=>{ALL[ix].userData.rc=[k%COLS,Math.floor(k/COLS)]});ALL.cols=COLS;ALL.rows=RW}
let RS=.72,RA=0;const RR=9.2,ringP=(u,cz0,th,rm)=>{const [c,rw]=u.rc,ph=(c-(ALL.cols-1)/2)*RA+(rw%2?RA/2:0)+th,R=RR*rm;
  return {x:R*Math.sin(ph),y:((ALL.rows-1)/2-rw)*(H*RS+.2),z:cz0-R*Math.cos(ph),ry:-ph,sh:Math.max(.16,Math.pow(Math.max(0,Math.cos(ph)),2.2))}};
/* 격자 자리: 표지를 가운데 칸에 */
let GC,GR,slot=[];
function layoutGrid(){GC=aspect<1?5:7;GR=Math.ceil(NC/GC);const mid=Math.floor(GR/2)*GC+Math.floor(GC/2);
  const order=SL.map((_,i)=>i).filter(i=>i!==HERO);order.splice(mid,0,HERO);slot=[];order.forEach((ci,k)=>slot[ci]=k)}
const GS=.42,GA=-.55;
const gpos=(k)=>{const c=k%GC,r=Math.floor(k/GC),dx=W*GS+.12,dy=H*GS+.12,x=(c-(GC-1)/2)*dx,y=((GR-1)/2-r)*dy;return new THREE.Vector3(x,y*Math.cos(GA)-.2,y*Math.sin(GA))};
/* 색 4종과 겹 4장 */
const hero=new THREE.Group();S.add(hero);
const CT=['night','silver','ice','night'].map(k=>tex('g2/c-'+k+'.jpg'));function CT0(){return CT[0]}
const colA=new THREE.Mesh(geo(),mat(CT[0])),colB=new THREE.Mesh(geo(),mat(CT[1],{depthWrite:false}));colB.position.z=.002;hero.add(colA,colB);
const LN=['L0.jpg','L1.webp','L2.webp'],lay=LN.map((n,i)=>{const g=new THREE.Group();const m=new THREE.Mesh(geo(),mat(tex('g2/'+n),{depthWrite:i===0}));m.renderOrder=i*3+1;g.add(m);
  const fill=new THREE.Mesh(geo(),new THREE.MeshBasicMaterial({color:0x111216,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));fill.renderOrder=i*3;if(i)g.add(fill);
  const ln=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>new THREE.Vector3(a*W/2,b*H/2,0))),new THREE.LineBasicMaterial({color:0x6f7482,transparent:true,opacity:0}));ln.renderOrder=i*3+2;g.add(ln);
  g.userData={m,fill,ln};hero.add(g);return g});
/* 글자 겹 바꾸기: 자르는 면 두 장 */
const L3b=new THREE.Mesh(geo(),mat(tex('g2/L2b.webp'),{depthWrite:false}));L3b.renderOrder=8;lay[2].add(L3b);
const cutA=new THREE.Plane(),cutB=new THREE.Plane();lay[2].userData.m.material.clippingPlanes=[cutA];L3b.material.clippingPlanes=[cutB];
const beam=new THREE.Mesh(new THREE.PlaneGeometry(.035,H*1.08),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));beam.renderOrder=9;lay[2].add(beam);
/* 조명: 색을 따로 칠하지 않고, 지금 보이는 장표를 흐려 뒤로 번지게 한다 */
const HT=['night','silver','ice','night'].map(k=>tex('g2/h-'+k+'.jpg'));
const mkGlow=(z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(W*2.6,W*2.6*.75),new THREE.MeshBasicMaterial({map:HT[0],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,toneMapped:false}));m.position.z=z;m.renderOrder=-1;m.userData.o=o;hero.add(m);return m};
const glowA=mkGlow(-.25,1),glowB=mkGlow(-.24,1);
/* 바닥 반사: 장표 아래로 뒤집어 흐리게 */
const refl=new THREE.Mesh(geo(),new THREE.MeshBasicMaterial({map:CT0(),transparent:true,depthWrite:false,opacity:0,toneMapped:false,alphaMap:(()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#000');g.addColorStop(.55,'#000');g.addColorStop(1,'#555');x.fillStyle=g;x.fillRect(0,0,4,128);return new THREE.CanvasTexture(c)})()}));
refl.scale.y=-1;refl.position.y=-H-.06;refl.renderOrder=0;hero.add(refl);
/* 102장 */
const pt=tex('g2/pages.jpg'),NP=41;
const pages=Array.from({length:NP},(_,i)=>{const m=new THREE.Mesh(geo(8,6,i),mat(pt,{opacity:0}));m.visible=false;S.add(m);return m});
/* 글자표 */
const caps=[...stg.querySelectorAll('.cp')].map(el=>({el,r:el.dataset.r.split(',').map(Number)}));
const lbl=[...stg.querySelectorAll('.lbl span')],sw=[...stg.querySelectorAll('.sw i')],prog=document.getElementById('prog');
let aspect=1,vw=1,vh=1,Df=8,Dg=12,dirty=true;
function size(){vw=box.clientWidth;vh=box.clientHeight;aspect=vw/vh;R.setSize(vw,vh,false);cam.aspect=aspect;cam.updateProjectionMatrix();
  const frac=aspect<1?.88:.46;Df=Math.max((W/frac)/(2*TAN*aspect),(H/(aspect<1?.34:.5))/(2*TAN));RS=aspect<1?.5:.72;RA=(W*RS+.22)/RR;layoutGrid();const gw=GC*(W*GS+.12),gh=GR*(H*GS+.12)*.85;Dg=Math.max(gw/(2*TAN*aspect)/.98,gh/(2*TAN)/.9);dirty=true}
size();addEventListener('resize',size);
let tp=0,pc=0,mx=0,my=0,tmx=0,tmy=0,run=false,t0=performance.now();
ST.create({trigger:stg,start:'top top',end:'bottom bottom',onUpdate:s=>{tp=s.progress}});
addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth*2-1;tmy=e.clientY/innerHeight*2-1},{passive:true});
new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)requestAnimationFrame(loop)}).observe(stg);
const V=new THREE.Vector3(),Q=new THREE.Quaternion(),E=new THREE.Euler();
function loop(now){if(!run)return;requestAnimationFrame(loop);
  const d=tp-pc;pc+=d*.09;mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;const time=(now-t0)/1000;
  if(Math.abs(d)<1e-5&&!dirty&&Math.abs(tmx-mx)<1e-3&&Math.abs(tmy-my)<1e-3&&pc>.30&&pc<.8)return;dirty=false;frame(pc,time)}
function frame(p,time){
  const narrow=aspect<1;
  const fF=seg(p,0,.12),fG=io(seg(p,.12,.26)),fL=io(seg(p,.30,.38)),fC=seg(p,.38,.48),fE=io(seg(p,.49,.57)),fT=seg(p,.62,.70),fM=io(seg(p,.73,.79)),fB=io(seg(p,.80,.87)),fK=seg(p,.85,1);
  /* 카메라 */
  let cz=lerp(Dg*1.25,Dg*1.16,oc(fF));cz=lerp(cz,Dg,fG);cz=lerp(cz,Df,fL);cz=lerp(cz,Df*1.08,fB);
  const cy=lerp(0,.35,fG*(1-fL));
  cam.position.set(mx*.35,cy-my*.2,cz);cam.lookAt(mx*.1,cy*.4,0);S.fog.near=cz+2;S.fog.far=cz+34;
  /* 표지 */
  const cz0=Dg*1.25,th=time*.035+fF*.9+fG*.4;
  const dk=lerp(.3,1,seg(p,.07,.17));
  walls.forEach(m=>{const u=m.userData,o=1-cl(fG*1.6);m.visible=o>.01&&p<.30;if(!m.visible)return;const rp=ringP(u,cz0,th,1+fG*.5);
    m.position.set(rp.x,rp.y,rp.z);m.rotation.set(0,rp.ry,0);m.scale.setScalar(RS);m.material.opacity=o;m.material.color.setScalar(rp.sh*lerp(.45,1,fF)*dk)});
  covers.forEach((m,i)=>{const u=m.userData;if(i===HERO&&p>=.30){m.visible=false;return}
    const k=slot[i],dl=(k/NC)*.35,g=io(cl((seg(p,.12,.26)-dl)/(1-.35)));
    const rp=ringP(u,cz0,th,1),gp=gpos(k);m.position.set(lerp(rp.x,gp.x,g),lerp(rp.y,gp.y,g),lerp(rp.z,gp.z,g));
    m.rotation.set(lerp(0,GA,g),lerp(rp.ry,0,g),0);m.material.color.setScalar(lerp(rp.sh*lerp(.45,1,fF)*dk,1,g));
    const s=lerp(RS,GS,g);m.scale.setScalar(s);
    const away=i===HERO?0:fL;m.position.z-=away*3;m.material.opacity=1-away*.88-seg(p,.40,.48)*.12;m.visible=m.material.opacity>.01});
  /* 고른 한 장 */
  const show=p>=.30;hero.visible=show;
  {const t=fC*3,ix=Math.min(2,Math.floor(t)),f=io(cl(t-ix)),e=fE*(1-fM),base=show?fL*(1-e*.75)*(1-fB):0;
   glowA.material.map=HT[ix];glowB.material.map=HT[ix+1];glowA.material.opacity=base*(1-f)*.95;glowB.material.opacity=base*f*.95;
   refl.material.map=CT[Math.round(t)%3];refl.material.opacity=base*(1-fT*.6)*.55;refl.visible=refl.material.opacity>.01}
  if(show){const gp=gpos(slot[HERO]);
    const e=fE*(1-fM),visH=2*Df*TAN,visW=visH*aspect;
    const GAP=1.55,TX=-1.0,TZ=.35,stackH=2*GAP*Math.sin(-TX)+(H*Math.cos(TZ)+W*Math.sin(TZ))*Math.cos(-TX),stackW=W*Math.cos(TZ)+H*Math.sin(TZ);
    const sE=Math.min(1,visH*(narrow?.5:.66)/stackH,visW*(narrow?.62:.42)/stackW);
    let hx=0,hy=narrow?visH*.16:0,s=lerp(1,sE,e);
    hx=lerp(0,narrow?-visW*.08:visW*.05,e);hy=lerp(hy,narrow?visH*.17:-visH*.045,e);
    if(fB>0){const k=lerp(0,16,io(fK)),a=(0-k)*rStep;hx=lerp(hx,rR*Math.sin(a),fB);hy=lerp(hy,-(0-k)*.07+.1,fB);s=lerp(s,PS,fB)}
    hero.position.set(lerp(gp.x,hx,fL),lerp(gp.y,hy,fL),lerp(gp.z,0,fL)+(fB>0?lerp(0,rR*Math.cos((0-lerp(0,16,io(fK)))*rStep)-rR,fB):0));
    hero.scale.setScalar(lerp(GS,s,fL));
    hero.rotation.set(lerp(GA,0,fL)+TX*e,(fB>0?lerp(0,(0-lerp(0,16,io(fK)))*rStep,fB):0),TZ*e);
    /* 색 */
    const layered=p>=.49&&p<.79;colA.visible=colB.visible=!layered;lay.forEach(g=>g.visible=layered);
    if(!layered){if(p<.49){const t=fC*3,ix=Math.min(2,Math.floor(t)),f=io(cl(t-ix));colA.material.map=CT[ix];colB.material.map=CT[ix+1];colB.material.opacity=f;sw.forEach((e,j)=>e.classList.toggle('on',j===Math.round(t)%3))}
      else{colA.material.map=AFT;colB.material.opacity=0}}
    lay.forEach((g,i)=>{g.position.z=(i-1)*GAP*e+(i===2?Math.sin(fT*Math.PI)*.18:0);const u=g.userData;u.ln.material.opacity=e*.9;u.fill.material.opacity=e*.96});
    /* 글자 바꾸기: 왼쪽에서 오른쪽으로 다시 쓰기 */
    const wx=lerp(-W/2-.05,W/2+.05,io(fT));lay[2].updateMatrixWorld();
    const n=V.set(1,0,0).applyQuaternion(lay[2].getWorldQuaternion(Q)).normalize(),pnt=lay[2].localToWorld(new THREE.Vector3(wx,0,0));
    cutA.setFromNormalAndCoplanarPoint(n,pnt);cutB.setFromNormalAndCoplanarPoint(n.clone().negate(),pnt);
    beam.position.x=wx;beam.material.opacity=Math.sin(fT*Math.PI)*.9;
    /* 이름표 */
    lbl.forEach((el,i)=>{const o=seg(p,.53+i*.012,.56+i*.012)*(1-seg(p,.72,.745));el.style.opacity=o;if(o<=0)return;
      let bx=-9,by=0;for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const w=lay[i].localToWorld(V.set(a*W/2,b*H/2,0)).project(cam);if(w.x>bx){bx=w.x;by=w.y}}
      const lx=Math.min((bx*.5+.5)*vw+18,vw-(narrow?54:150));el.style.transform=`translate(${lx}px,${(-by*.5+.5)*vh-12}px)`})}
  /* 102장 띠 */
  const kk=lerp(0,16,io(fK));
  pages.forEach((m,i)=>{if(i===0||fB<=0){m.visible=false;return}const a=(i-kk)*rStep;if(Math.abs(a)>1.7){m.visible=false;return}
    const rise=io(cl(fB*1.6-Math.abs(i-kk)*.06));m.visible=rise>0;m.material.opacity=rise*(1-cl((Math.abs(a)-1.1)/.6));
    m.position.set(rR*Math.sin(a),-(i-kk)*.07+.1-(1-rise)*1.2,rR*Math.cos(a)-rR);m.rotation.set(0,a,0);m.scale.setScalar(PS)});
  /* 글자 */
  caps.forEach(c=>{const [a,b]=c.r,o=seg(p,a,a+.025)*(1-seg(p,b-.025,b));c.el.style.opacity=o;c.el.style.setProperty('--y',(1-o)*16+'px');c.el.classList.toggle('vis',o>.6)});
  prog.style.width=(p*100)+'%';
  R.render(S,cam)}
const AFT=tex('g2/after.jpg'),PS=.5,rR=7,rStep=(W*PS+.16)/7;
}
