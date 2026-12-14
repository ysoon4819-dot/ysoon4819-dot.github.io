// 얌순이 피피티 연구소 사이트를 만든다: node src/build.mjs → dist/
// 고칠 곳: 문구 · 링크는 site.json 과 content/*.json, 생김새는 src/style.css, 화면 구성은 이 파일.
// 설치할 패키지 없음 (Node 18 이상만 있으면 된다).
import fs from 'fs';
import path from 'path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const dist = path.join(root, 'dist');
const read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));

const cfg = read('site.json');
const CATS = read('content/categories.json');
const products = read('content/products.json');
const SHOW = read('content/showcase.json');
const FAQ = read('content/faq.json');
const SITE = cfg.siteUrl.replace(/\/$/, '');
const NAME = cfg.siteName;
const CM = cfg.commission;
const RV = cfg.reviews;
const STORE_NAVER = cfg.stores.naver;
const STORE_LATPEED = cfg.stores.latpeed;
const TODAY = new Date().toISOString().slice(0, 10);

const catOf = Object.fromEntries(CATS.map(c => [c.slug, c]));
for (const p of products) p.cat = catOf[p.category];
const N = products.length;
const bySlug = Object.fromEntries(products.map(p => [p.slug, p]));
const listOf = c => c.products.map(s => bySlug[s]).filter(Boolean);

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const won = n => n === 0 ? '무료' : n ? n.toLocaleString('ko-KR') + '원' : '';
const A = s => '/' + s; // 사이트 안 경로. 쓸 때 페이지 위치에 맞춰 상대 경로로 바뀐다
const WALL = SHOW.wall.map(A), PROPOSAL = SHOW.proposal.map(A), PORTFOLIO = SHOW.portfolio.map(A), BEFORE_AFTER = A(SHOW.beforeAfter);

// ---------- 공통 틀
const css = fs.readFileSync(path.join(root, 'src/style.css'), 'utf8');
const ARROW = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const NAV = [['/c/proposal/', '제안서 · 사업계획서'], ['/c/career/', '포트폴리오'], ['/c/season/', '시즌 행사'], ['/c/presentation/', '발표 · 보고'], ['/c/fun/', '모임 · 재미'], ['/c/ai-skill/', 'AI 스킬']];
function page({ url, title, desc, body, jsonld = [], image }) {
  const canon = SITE + url;
  return `<!DOCTYPE html>
<html lang="ko"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
${cfg.naverVerify ? `<meta name="naver-site-verification" content="${esc(cfg.naverVerify)}">` : ''}
${cfg.googleVerify ? `<meta name="google-site-verification" content="${esc(cfg.googleVerify)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(NAME)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
${image ? `<meta property="og:image" content="${SITE + image}">` : ''}
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard.min.css">
<style>${css}</style>
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head><body>
<div class="topwrap"><header class="top">
<a class="brand" href="/"><span class="tile">얌</span><span>${esc(NAME)}</span></a>
<nav class="menu">${NAV.map(([h, t]) => `<a href="${h}"${url.startsWith(h) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<a class="pill dark" href="/custom/">제작 의뢰 ${ARROW}</a>
</header></div>
<main>${body}</main>
<footer class="foot"><div class="wrap">
<div class="f-cta"><p class="big">PPT 가 급하면,<br><mark>시안부터 받아 보세요.</mark></p><a class="pill lime" href="/custom/">제작 의뢰 ${ARROW}</a></div>
<div class="f-cols">
<div><p class="brand"><span class="tile">얌</span>${esc(NAME)}</p><p class="mute">PowerPoint 템플릿 ${N}종과 제안서 · 포트폴리오 제작</p></div>
<div><p class="f-h">템플릿</p>${CATS.map(c => `<a href="/c/${c.slug}/">${esc(c.name)}</a>`).join('')}</div>
<div><p class="f-h">의뢰</p><a href="/custom/">제작 의뢰 안내</a><a href="${CM.kmongPpt}" rel="nofollow">크몽 · PPT 제작</a><a href="${CM.kmongPortfolio}" rel="nofollow">크몽 · 포트폴리오 제작</a><a href="${CM.contact}" rel="nofollow">문의하기</a></div>
<div><p class="f-h">판매처</p><a href="${STORE_NAVER}" rel="nofollow">네이버 스마트스토어</a><a href="${STORE_LATPEED}" rel="nofollow">래피드</a><a href="https://kmong.com" rel="nofollow">크몽</a></div>
</div></div></footer>
</body></html>`;
}

const card = p => `<a class="card" href="/t/${p.slug}/"><span class="c-img"><img src="${A(p.thumb)}" alt="${esc(p.title)}" loading="lazy" width="600" height="600"></span><span class="c-cat">${esc(p.cat.name)}</span><span class="c-t">${esc(p.title)}</span><span class="c-p">${won(p.price)}</span></a>`;
const wall = (list, cls = '', lazy = true) => `<div class="wall ${cls}">${list.map(s => `<img src="${s}" alt=""${lazy ? ' loading="lazy"' : ''} width="960" height="540">`).join('')}</div>`;
const stats = items => `<div class="stats">${items.map(([n, u, t]) => `<div class="stat"><p class="n">${n}<span>${u}</span></p><p class="t">${t}</p></div>`).join('')}</div>`;
const chips = cur => `<nav class="chips">${CATS.map(c => `<a href="/c/${c.slug}/"${c === cur ? ' aria-current="page"' : ''}>${esc(c.name)} <small>${listOf(c).length}</small></a>`).join('')}</nav>`;
const reviews = () => `<section class="sec reviews"><div class="wrap">
<p class="eyebrow">● 구매 후기</p>
<h2 class="h-big">${RV.count}분이 남긴 후기,<br><span class="mute">만족 ${RV.satisfied}.</span></h2>
<div class="quotes">${RV.quotes.map(([q, w], i) => `<figure class="quote${i === 0 ? ' hl' : ''}"><blockquote>${esc(q)}</blockquote><figcaption>${esc(w)}</figcaption></figure>`).join('')}</div>
<p class="note">${esc(RV.source)}에서 문장을 옮겼습니다. 이름 일부는 가렸습니다.</p>
</div></section>`;
const commission = (lead = true) => `<section class="sec dark commission" id="commission"><div class="wrap">
<div class="sec-head"><div><p class="eyebrow lime-t">● PPT 제작 의뢰</p>
<h2 class="h-big">제안서도 포트폴리오도<br><mark>시안이 먼저, 빠르게.</mark></h2></div>
<p class="lead">원고가 정리되지 않았어도 괜찮습니다. 메모 · 기존 문서 · 이력만 보내 주시면, 목차와 장마다 할 말을 먼저 정리해 보내 드리고 바로 시안으로 넘어갑니다. 마감이 급하면 당일 작업도 가능합니다.</p></div>
<div class="svc">
<article class="svc-card"><div class="svc-top"><span class="tag">01 · 제안서 · 사업계획서</span><p class="days"><b>당일</b> 작업 가능</p></div>
<h3>평가받는 자료,<br>구조안부터 시안까지 빠르게.</h3>
<ul><li>입찰 · IT 제안서, 사업계획서 · IR, 정부지원사업 발표</li><li>디자인 전에 목차와 장별 핵심 문장을 먼저 확인</li><li>분위기가 다른 시안 2종 중에서 고르기</li></ul>
${wall(PROPOSAL.slice(0, 4), 'mini')}
<div class="btns"><a class="pill lime" href="${CM.kmongPpt}" rel="nofollow">제안서 의뢰하기 ${ARROW}</a><a class="pill ghost-l" href="/c/proposal/">제안서 템플릿 보기</a></div></article>
<article class="svc-card"><div class="svc-top"><span class="tag">02 · 포트폴리오</span><p class="days"><b>당일</b> 작업 가능</p></div>
<h3>흩어진 경험을,<br>뽑히는 한 권으로 빠르게.</h3>
<ul><li>취업 · 이직 포트폴리오, 직무별 디자인</li><li>프로젝트 고르기 · 순서 · 장별 흐름까지 함께 정리</li><li>질문지에 답만 하면 원고 작성부터 시작</li></ul>
${wall(PORTFOLIO.slice(0, 4), 'mini')}
<div class="btns"><a class="pill lime" href="${CM.kmongPortfolio}" rel="nofollow">포트폴리오 의뢰하기 ${ARROW}</a><a class="pill ghost-l" href="/c/career/">포트폴리오 템플릿 보기</a></div></article>
</div>
<ol class="flow"><li><b>01</b>문의<span>용도 · 장 수 · 마감일 · 지금 있는 자료</span></li><li><b>02</b>구조안<span>목차와 장마다 핵심 문장 먼저</span></li><li class="on"><b>03</b>시안<span>앞쪽 몇 장을 2종으로 빠르게</span></li><li><b>04</b>완성 · 수정<span>고른 시안으로 전체 · PPTX + PDF</span></li></ol>
${lead ? `<p class="more"><a href="/custom/">진행 방식 · 자주 묻는 질문 자세히 ${ARROW}</a></p>` : ''}
</div></section>`;

// ---------- 쓰기: 사이트 안 절대 경로(href="/..", src="/..")를 페이지 위치 기준 상대 경로로 바꿔
//            GitHub Pages(주소 뒤에 저장소 이름이 붙는 곳) · Cloudflare 어디에 올려도 열리게 한다
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'assets'), dist, { recursive: true });
const write = (file, html) => {
  const depth = file.split('/').length - 1;
  const pre = depth ? '../'.repeat(depth) : './';
  html = html.replace(/(href|src)="\/([^"]*)"/g, (m, a, u) => `${a}="${pre}${u}"`);
  const f = path.join(dist, file);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html, 'utf8');
};
const crumbs = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: SITE + it[1] })) });

// 상품 페이지
for (const p of products) {
  const url = `/t/${p.slug}/`;
  const title = `${p.title}${p.subtitle ? ' | ' + p.subtitle : ''} - ${NAME}`;
  const desc = (p.description || p.name).slice(0, 150);
  const related = listOf(p.cat).filter(q => q !== p).slice(0, 4);
  const isPf = p.category === 'career';
  const body = `<div class="wrap">
<nav class="crumb"><a href="/">홈</a> / <a href="/c/${p.cat.slug}/">${esc(p.cat.name)}</a></nav>
<section class="p-hero">
<div class="p-img">${p.thumb ? `<img src="${A(p.thumb)}" alt="${esc(p.title)} 대표 이미지" width="600" height="600">` : ''}</div>
<div class="p-txt">
<p class="eyebrow">● ${esc(p.cat.name)}</p>
<h1>${esc(p.title)}</h1>
<p class="sub">${esc(p.name)}</p>
<p class="price">${won(p.price)}</p>
<div class="btns col">
${p.naver ? `<a class="pill dark lg" href="${p.naver}" rel="nofollow">네이버 스마트스토어에서 구매 ${ARROW}</a>` : ''}
<a class="pill ${p.naver ? 'ghost' : 'dark'} lg" href="${p.latpeed}" rel="nofollow">${p.price === 0 ? '래피드에서 무료로 받기' : '래피드에서 구매 · 바로 다운로드'} ${ARROW}</a>
</div>
<ul class="perks"><li>편집 가능한 PPTX</li><li>예시가 채워진 장</li><li>판매처 결제 · 파일 바로 받기</li></ul>
<p class="note">${p.naver ? '스마트스토어는 결제 후 이메일로 파일 링크를 보내 드립니다. ' : ''}가격은 판매처 표시가 기준입니다.</p>
</div></section>
<aside class="fill-band"><div><p class="eyebrow">● 직접 채우기 어렵다면</p><p class="fb-t">이 템플릿에 <mark>내 내용을 채워</mark> 드립니다.</p><p class="mute">${isPf ? '이력과 프로젝트 자료만 보내 주세요. 당일 작업도 가능하고, 시안을 먼저 보여 드립니다.' : '원고 · 메모만 보내 주세요. 당일 작업도 가능하고, 구조안과 시안을 먼저 보여 드립니다.'}</p></div>
<a class="pill dark lg" href="${isPf ? CM.kmongPortfolio : CM.kmongPpt}" rel="nofollow">${isPf ? '포트폴리오' : 'PPT'} 제작 의뢰 ${ARROW}</a></aside>
<article class="body">${p.body}</article>
${p.previews.length ? `<section class="previews"><h2 class="h-mid">미리보기</h2>${p.previews.map((src, i) => `<img src="${A(src)}" alt="${esc(p.title)} 미리보기 ${i + 1}" loading="lazy" width="860">`).join('')}</section>` : ''}
${related.length ? `<section class="related"><div class="sec-head"><h2 class="h-mid">${esc(p.cat.name)} 다른 템플릿</h2><a class="link" href="/c/${p.cat.slug}/">모두 보기 ${ARROW}</a></div><div class="grid">${related.map(card).join('')}</div></section>` : ''}
</div>`;
  const offers = [p.naver, p.latpeed].filter(Boolean).map(u => ({ '@type': 'Offer', url: u, priceCurrency: 'KRW', price: p.price ?? 0, availability: 'https://schema.org/InStock' }));
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Product', name: p.title, description: desc, image: p.thumb ? [`${SITE}/${p.thumb}`] : undefined, brand: { '@type': 'Brand', name: NAME }, offers },
    crumbs([['홈', '/'], [p.cat.name, `/c/${p.cat.slug}/`], [p.title, url]]),
  ];
  write(`t/${p.slug}/index.html`, page({ url, title, desc, body, jsonld, image: p.thumb && '/' + p.thumb }));
}

// 분류 페이지
for (const c of CATS) {
  const list = listOf(c);
  const url = `/c/${c.slug}/`;
  const ask = c.slug === 'career' ? ['포트폴리오도 맡길 수 있습니다', '이력과 자료만 주시면 당일 작업도 가능하고, 시안을 먼저 보여 드립니다.', CM.kmongPortfolio]
    : c.slug === 'proposal' ? ['제안서도 맡길 수 있습니다', '원고 · 메모만 주시면 당일 작업도 가능하고, 구조안과 시안을 먼저 보여 드립니다.', CM.kmongPpt] : null;
  const body = `<div class="wrap">
<nav class="crumb"><a href="/">홈</a> / 템플릿</nav>
<section class="c-hero"><h1 class="h-xl">${esc(c.h1)} <span class="count">${list.length}</span></h1><p class="lead">${esc(c.desc)}</p></section>
${chips(c)}
<div class="grid">${list.map(card).join('')}</div>
${ask ? `<aside class="fill-band"><div><p class="fb-t">${ask[0]}</p><p class="mute">${ask[1]}</p></div><a class="pill dark lg" href="${ask[2]}" rel="nofollow">의뢰하기 ${ARROW}</a></aside>` : ''}
</div>`;
  write(`c/${c.slug}/index.html`, page({ url, title: `${c.h1} ${list.length}종 - ${NAME}`, desc: c.desc, body, jsonld: [crumbs([['홈', '/'], [c.name, url]])] }));
}

// 의뢰 페이지
write('custom/index.html', page({
  url: '/custom/', title: `PPT 제작 의뢰 · 제안서 · 포트폴리오 제작, 시안부터 빠르게 - ${NAME}`,
  desc: '제안서 · 사업계획서 · 포트폴리오 PPT 제작. 원고가 없어도 구조안부터 잡고, 시안을 먼저 빠르게 보여 드립니다. 급하면 당일 작업도 가능합니다.',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  body: `<section class="hero solo"><div class="wrap">
<p class="eyebrow">● PPT 제작 의뢰 · 제안서 · 포트폴리오</p>
<h1 class="h-hero">마감이 급한 PPT,<br><span class="inl"><img src="${WALL[4]}" alt=""></span> <mark>시안부터 빠르게.</mark></h1>
<div class="hero-side"><p class="lead">구조를 먼저 잡고, 시안을 먼저 보여 드립니다. 서비스 기획자가 목차와 장마다 할 말을 정리한 뒤 디자인하니, 다시 만드는 일이 줄고 완성이 빨라집니다. 급하면 당일 작업도 가능합니다.</p>
<div class="btns"><a class="pill dark lg" href="${CM.kmongPpt}" rel="nofollow">제안서 의뢰 ${ARROW}</a><a class="pill ghost lg" href="${CM.kmongPortfolio}" rel="nofollow">포트폴리오 의뢰 ${ARROW}</a></div></div>
${stats([['당일', '', '작업 가능 · 제안서 · 포트폴리오'], ['2', '종', '분위기가 다른 시안'], [N, '종', '직접 만든 템플릿'], [RV.count, '개', `구매 후기 · 만족 ${RV.satisfied}`]])}
</div></section>
<section class="sec"><div class="wrap">
<p class="eyebrow">● 왜 빠른가</p><h2 class="h-big">빠른 건 손이 아니라<br><span class="mute">순서 덕분입니다.</span></h2>
<div class="why">
<article><b>01</b><h3>원고 없어도 접수</h3><p>메모 · 녹음 · 기존 문서 · 한글(HWP) 파일만 있어도 목차부터 설계합니다.</p></article>
<article class="lime"><b>02</b><h3>구조안 먼저 확인</h3><p>디자인 전에 목차와 장별 핵심 문장을 먼저 보내 드립니다. 큰 수정을 앞에서 막습니다.</p></article>
<article><b>03</b><h3>시안 2종 먼저</h3><p>앞쪽 몇 장을 분위기가 다른 두 가지로 먼저 보여 드리고, 고른 쪽으로 전체를 만듭니다.</p></article>
<article class="dark"><b>04</b><h3>템플릿 ${N}종의 손</h3><p>직접 만든 템플릿 ${N}종의 장 구성과 도식이 바탕이라, 처음부터 그리지 않아도 됩니다.</p></article>
</div></div></section>
${commission(false)}
<section class="sec"><div class="wrap">
<div class="sec-head"><div><p class="eyebrow">● 구조부터 바꾸면</p><h2 class="h-big">같은 원고,<br><span class="mute">구조만 바꿨습니다.</span></h2></div><p class="lead">원고를 다시 쓰지 않아도 순서와 장 나누기만 바뀌면 보는 사람이 따라오는 속도가 달라집니다. 아래 AFTER 는 직접 만든 템플릿 장이며 고객 작업물이 아닙니다.</p></div>
<img class="ba" src="${BEFORE_AFTER}" alt="원고를 구조안으로 정리한 뒤 장표로 만든 예" loading="lazy" width="860">
</div></section>
<section class="sec"><div class="wrap">
<p class="eyebrow">● 포트폴리오 견본</p><h2 class="h-big">직무마다<br><span class="mute">다른 얼굴로.</span></h2>
${wall(PORTFOLIO, 'six')}
<p class="note">직접 만든 포트폴리오 템플릿 장입니다. 사진 속 인물 · 작업물은 예시입니다.</p>
</div></section>
${reviews()}
<section class="sec"><div class="wrap narrow">
<p class="eyebrow">● 자주 묻는 질문</p><h2 class="h-big">궁금한 점</h2>
<div class="faq">${FAQ.map(({ q, a }) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<div class="btns center"><a class="pill dark lg" href="${CM.contact}" rel="nofollow">마감일 알려 주고 문의하기 ${ARROW}</a></div>
</div></section>`,
}));

// 홈
const PICKS = SHOW.featured.map(s => bySlug[s]).filter(Boolean);
const homeBody = `<section class="hero"><div class="wrap">
<p class="eyebrow">● ${esc(NAME)} · PPT 템플릿 ${N}종 · 제작 의뢰</p>
<h1 class="h-hero">PPT,<br>고르거나 <span class="inl"><img src="${WALL[4]}" alt=""></span><br><mark>맡기거나.</mark></h1>
<div class="hero-side"><p class="lead">예시가 채워진 편집 가능한 템플릿 ${N}종. 직접 채울 시간이 없다면 제안서 · 포트폴리오를 시안부터 빠르게, 급하면 당일에 만들어 드립니다.</p>
<div class="btns"><a class="pill dark lg" href="#templates">템플릿 보기 ${ARROW}</a><a class="pill ghost lg" href="/custom/">제작 의뢰 ${ARROW}</a></div></div>
<div class="bento">
<a class="b-wall" href="#templates">${wall(WALL.slice(0, 9), 'nine', false)}<span class="b-cap">템플릿 ${N}종 · 전부 직접 만든 장</span></a>
<a class="b-lime" href="/custom/"><p class="b-k">급한 PPT 라면</p><p class="b-n">당일<span>작업 가능</span></p><p class="b-t">제안서 · 사업계획서 · 포트폴리오<br>구조안과 시안을 먼저 보여 드립니다</p></a>
<div class="b-dark"><p class="b-n">${RV.count}<span>개</span></p><p class="b-t">구매 후기 · 만족 ${RV.satisfied}</p><p class="b-q">“${esc(RV.quotes[1][0])}”</p></div>
</div>
${stats([[N, '종', '편집 가능한 PPT 템플릿'], [RV.count, '개', '제작 의뢰 구매 후기'], [RV.satisfied.replace('%', ''), '%', '후기 만족'], ['4', '곳', '판매처 · 스마트스토어 · 래피드 · 크몽 · 재능넷']])}
</div></section>
<section class="sec" id="templates"><div class="wrap">
<div class="sec-head"><div><p class="eyebrow">● 템플릿</p><h2 class="h-big">바로 쓰는 템플릿,<br><span class="mute">예시까지 채워서.</span></h2></div><p class="lead">빈 칸만 있는 양식이 아니라, 가상의 회사 · 사람 예시로 채워 두어 장마다 무엇을 쓰면 되는지 보입니다. 모두 PowerPoint 에서 바로 고칩니다.</p></div>
${chips(null)}
<div class="grid">${PICKS.map(card).join('')}</div>
</div></section>
${commission(true)}
<section class="sec"><div class="wrap">
<p class="eyebrow">● 분류별로 보기</p><h2 class="h-big">어디에 쓰실 건가요?</h2>
<div class="cats">${CATS.map((c, i) => { const l = listOf(c); return `<a class="cat${i === 0 ? ' dark' : ''}" href="/c/${c.slug}/"><span class="cat-n">${String(i + 1).padStart(2, '0')}</span><span class="cat-t">${esc(c.name)}</span><span class="cat-c">${l.length}종</span><span class="cat-imgs">${l.slice(0, 3).map(p => `<img src="${A(p.thumb)}" alt="" loading="lazy" width="600" height="600">`).join('')}</span></a>`; }).join('')}</div>
</div></section>
${reviews()}
<section class="sec"><div class="wrap"><div class="sold"><p class="eyebrow">● 이곳에서 팔고 있습니다</p><div class="marks"><a href="${STORE_NAVER}" rel="nofollow">NAVER 스마트스토어</a><a href="${STORE_LATPEED}" rel="nofollow">latpeed 래피드</a><a href="${CM.kmongPpt}" rel="nofollow">kmong 크몽</a><span>재능넷</span></div></div></div></section>`;
write('index.html', page({ url: '/', title: `PPT 템플릿 ${N}종 · 제안서 · 포트폴리오 제작 의뢰 - ${NAME}`,
  desc: `편집 가능한 PowerPoint 템플릿 ${N}종과 제안서 · 사업계획서 · 포트폴리오 제작 의뢰. 원고가 없어도 구조안부터, 시안을 먼저 빠르게 보여 드립니다.`,
  body: homeBody, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, url: SITE + '/' }] }));

// 검색엔진 파일 · 404
const urls = ['/', '/custom/', ...CATS.map(c => `/c/${c.slug}/`), ...products.map(p => `/t/${p.slug}/`)];
const raw = (f, s) => fs.writeFileSync(path.join(dist, f), s, 'utf8');
raw('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
raw('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
raw('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(NAME)}</title><link>${SITE}/</link><description>PPT 템플릿 ${N}종</description>\n${products.map(p => `<item><title>${esc(p.title)}</title><link>${SITE}/t/${p.slug}/</link><description>${esc((p.description || p.name).slice(0, 150))}</description><pubDate>${new Date().toUTCString()}</pubDate></item>`).join('\n')}\n</channel></rss>\n`);
// 404 는 어느 주소에서 열릴지 모르므로 사이트 주소 기준 절대 경로로 둔다
fs.writeFileSync(path.join(dist, '404.html'), page({ url: '/404.html', title: `페이지를 찾을 수 없습니다 - ${NAME}`, desc: '페이지를 찾을 수 없습니다.', body: '<div class="wrap"><section class="c-hero"><h1 class="h-xl">페이지를 찾을 수 없습니다</h1><p><a class="pill dark" href="/">홈으로</a></p></section></div>' })
  .replace(/(href|src)="\/([^"]*)"/g, (m, a, u) => `${a}="${SITE}/${u}"`), 'utf8');
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

console.log(`dist: 상품 ${N} · 분류 ${CATS.length} · 홈 · 의뢰 · 404`);
