# tessol-tools

(주)테솔 홈페이지(www.tessol.com) 실무 계산 도구 스크립트입니다.

- 노점·상대습도 계산기 (`dewpoint`)
- 온도 매핑 센서 개수 계산기 (`mapping`)
- 평균 동적 온도(MKT) 계산기 (`mkt`)
- 교정 정확도 비율(TUR) 계산기 (`tur`)
- 온도 매핑 준비 점검표 (`mapcheck`)

페이지 본문 문단에 `[[TESSOL-TOOL:이름]]`을 넣으면 그 자리에 도구가 그려집니다.
입력값은 브라우저 안에서만 계산하며 서버로 보내지 않습니다.

## 제품 구성 선택기 (`tessol-config.js`)

상품 상세 본문 문단에 `[[TESSOL-TOOL:config]]`(또는 `[[TESSOL-TOOL:config:슬러그]]`)를 넣으면 주문 모델명 조합기와 실사 외형 조합 이미지가 그려집니다.
제품별 주문 코드표는 `tessol-config.js`의 `CFG`에, 외형 이미지 조각은 `cfg/<제품>/`에 있습니다.

## 기술 위키 (`tessol-wiki.js`)

`/wiki` 주소에서만 `tessol-tools.js`가 `tessol-wiki.min.js`를 불러옵니다. 본문·링크는 CMS 페이지 빌더가 서버 HTML로 내보내고, 이 스크립트는 좌측 문서 메뉴·목차·위키 검색·위치 표시·H1·구조화 데이터(TechArticle·BreadcrumbList·DefinedTerm)만 더합니다.
문서 목록은 `wiki/data.json`(CMS에 실제 저장된 문서만), 화면 코드는 `wiki/wiki_core.js`, 빌드는 `python3 wiki/build.py`.

## 제품 비교표 (`tessol-compare.js`)

상품 상세(`/products/대분류/중분류/키`)에서 `tessol-tools.js`가 `tessol-compare.min.js`를 불러옵니다. 각 상품 사양표 바로 뒤에 같은 시리즈·같은 분류 다른 브랜드 제품 비교표를 붙입니다(PC 표, 휴대폰은 두 칸 비교+제품 선택).
데이터는 `cmp/<it_key>.json`(공개 상세 사양표에서 자동 생성, 생성 스크립트는 프로젝트 폴더 compare_table/build_all.py). 데이터 파일이 없는 상품은 아무것도 그리지 않습니다.

## MadgeTech 소프트웨어·드라이버 안내 (`tessol-mtsw.js`)

`tessol-tools.js` 끝에 그대로 붙어 있습니다(원본은 `tessol-mtsw.js`). `/brands/madgetech` 히어로 아래 3칸, 안내 페이지 본문 `[[TESSOL-TOOL:mtsw]]` 자리의 다운로드 첫 화면·3단계, MadgeTech 상품 상세의 '소프트웨어' 한 줄을 그립니다. 제조사 새 버전이 나오면 `V`의 버전·주소만 고칩니다.

## 제품 자료 PDF 바로 열기 (`pdfdocs/`)

상품 상세의 제품 자료(`a.pview-docs__item`)를 누르면 새 탭에서 PDF를 엽니다. `/shopact/download`(서버 500)는 `pdfdocs/pdf_map.json`의 `s`(구 사이트 정적 주소 또는 같은 관리번호 자료실 글 번호)로, 자료실 글 링크와 `/postact/download`(`p`)는 글을 한 번 불러 세션을 만든 뒤 첨부 PDF를 받아 엽니다. 찾지 못하면 원래 링크를 엽니다. CMS 자료는 바꾸지 않습니다.

## 브랜드 페이지 소개 영역 (`tessol-brand.js`)

`/brands/<키>`에서만 `tessol-tools.js`가 `tessol-brand.min.js`를 불러옵니다. 위치 표시 아래·제품 목록 위에 제목·소개·사실 표·대표 제품군을, 제품 목록 아래에 공급 안내·적용 산업·FAQ·작성 표기를 그리고 FAQPage·Brand 구조화 데이터를 넣습니다. 배너의 긴 소개 문단은 첫 줄만 남깁니다.
내용은 `brand/<키>.json`(없으면 아무것도 그리지 않음), 사진은 tessol.com 주소 또는 `brand/img/`. 빌드는 `npx terser tessol-brand.js -c -m -o tessol-brand.min.js`.
