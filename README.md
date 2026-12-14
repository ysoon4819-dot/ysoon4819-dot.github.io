# 얌순이 피피티 연구소 사이트

PPT 템플릿을 소개하고 판매처(스마트스토어 · 래피드)로 보내며, 제안서 · 포트폴리오 제작 의뢰를 받는 사이트입니다.
`main` 에 올리면 GitHub Actions 가 사이트를 만들어 GitHub Pages 에 자동 배포합니다.

## 폴더

| 경로 | 무엇 | 누가 주로 고치나 |
|------|------|------|
| `site.json` | 사이트 이름 · 주소 · 판매처 · 의뢰 링크 · 후기 · 검색엔진 확인 코드 | 둘 다 |
| `content/products.json` | 상품 49개: 제목 · 가격 · 구매 링크 · 설명 · 본문 · 이미지 경로 | 둘 다 |
| `content/categories.json` | 분류 6개와 분류마다 상품 순서 | 둘 다 |
| `content/showcase.json` | 첫 화면 장표 벽 · 의뢰 견본 · 홈 추천 상품 | 둘 다 |
| `content/faq.json` | 의뢰 페이지 자주 묻는 질문 | 둘 다 |
| `assets/img/` | 줄인 이미지 (상품 대표 · 미리보기 · 견본) | 이미지 바꿀 때 |
| `src/style.css` | 생김새 | 디자인 |
| `src/build.mjs` | 페이지 구성 (홈 · 의뢰 · 분류 · 상품) | 구조 바꿀 때 |
| `dist/` | 만들어진 사이트. 저장소에 올리지 않음 | — |

## 내 PC 에서 보기

Node 18 이상만 있으면 됩니다. 설치할 패키지는 없습니다.

```powershell
node src/build.mjs
```

```powershell
node src/serve.mjs
```

브라우저에서 http://localhost:4321 을 엽니다.

## 같이 작업하는 순서

1. 작업 전에 최신으로 받기 (GitHub Desktop: **Fetch origin → Pull**)
2. 새 브랜치 만들기. 이름은 할 일로: `copy/newyear-title`, `product/add-xmas2027`, `design/hero`
3. 고치고 내 PC 에서 `node src/build.mjs` → `node src/serve.mjs` 로 확인
4. 커밋 · 푸시 → GitHub 에서 **Pull Request** 열기
5. PR 을 열면 빌드 확인이 자동으로 돕니다. 초록 체크가 뜨면 다른 사람이 보고 **Merge**
6. `main` 에 합쳐지면 1~2분 뒤 사이트에 반영됩니다 (Actions 탭에서 진행 확인)

같은 파일을 동시에 고치면 충돌이 납니다. `content/products.json` 은 상품 단위로 나눠 맡고, 큰 작업 전에는 누가 무엇을 고치는지 이슈로 남겨 주세요.

## 자주 하는 일

| 하려는 일 | 고칠 곳 |
|------|------|
| 상품 가격 · 링크 바꾸기 | `content/products.json` 에서 그 상품의 `price` · `naver` · `latpeed` |
| 새 상품 넣기 | `content/products.json` 에 한 덩어리 추가 → `content/categories.json` 해당 분류 `products` 에 `slug` 추가 → `assets/img/<slug>/thumb.jpg` (600×600) · `01.jpg` … (가로 860) 넣기 |
| 홈 추천 상품 바꾸기 | `content/showcase.json` 의 `featured` |
| 의뢰 링크 · 후기 문장 | `site.json` 의 `commission` · `reviews` |
| 사이트 주소가 정해졌을 때 | `site.json` 의 `siteUrl` (사이트맵 · 검색엔진용 주소에 쓰임) |
| 네이버 · 구글 소유 확인 | `site.json` 의 `naverVerify` · `googleVerify` |

## 지킬 것

- 숫자 · 후기는 실제 기록만. 지어낸 판매량 · 고객사 · 후기는 넣지 않습니다.
- 고객 작업물은 고객 허락 없이 올리지 않습니다. 견본은 직접 만든 템플릿 장만 씁니다.
- 블로그 글과 같은 문장을 그대로 붙이지 않습니다 (네이버 유사 문서로 밀림).
- 비밀번호 · API 키 · 개인 연락처는 저장소에 올리지 않습니다.

## 처음 한 번 설정 (저장소 주인)

1. GitHub 에 저장소를 만들고 이 폴더를 올립니다 (GitHub Desktop: **Add local repository → Publish repository**).
2. 저장소 **Settings → Pages → Build and deployment → Source: GitHub Actions**
3. **Settings → Collaborators → Add people** 로 동료 초대
4. 배포 주소(`https://ysoon4819-dot.github.io/`, 저장소 이름이 `ysoon4819-dot.github.io` 라 주소 뒤에 경로가 붙지 않음)가 나오면 `site.json` 의 `siteUrl` 을 그 주소로 바꿔 올립니다.
