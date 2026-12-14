# 홈 리디자인 시안

`redesign/` 은 claude.ai 아티팩트로 게시한 홈 시안(v22)과 같은 파일입니다. 실제 사이트(`src/build.mjs`)에는 아직 옮기지 않았습니다.

- `index.src.html`: 페이지 원본. `/*PRODUCTS*/` 같은 자리표시자를 `build.py` 가 채워 `index.html` 을 만듭니다.
- `stage.js`: three.js 3D 무대. `build.py` 가 `index.html` 안에 넣습니다.
- `scripts/`: 썸네일, 장표, 3D 벽과 표지 그림을 만드는 스크립트. 드라이브 상품 폴더는 환경 변수 `DRIVE_PRODUCTS`, 템플릿 원본은 `~/workspace/desk-kit/archive/templates/` 에서 읽습니다.

`build.py` 는 그림 폴더(`g/`, `t/` 등)가 있는 곳에서 실행합니다. 스크립트 안의 경로는 작업하던 임시 폴더 기준이라 그대로는 돌지 않을 수 있습니다.
