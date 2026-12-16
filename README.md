# 삼국지 시대 지도

황건적의 난(184)부터 오의 멸망(280)까지, 삼국지연의를 기준으로 인물의 거점과 이동 경로, 전투를 지도 위에 보여주는 SPA.

## 기술 스택

- Vue 3 (Composition API, `<script setup>`) + TypeScript + Vite
- Vue Router, Pinia
- PrimeVue 4 + Tailwind CSS 4 + `tailwindcss-primeui`

> PrimeVue 5부터는 라이선스 키가 없으면 화면에 경고 배너가 뜬다. 무료로 쓰는 4.x로 고정해 두었다.

## 명령어

```bash
npm install
npm run dev          # 개발 서버
npm run lint:fix     # oxlint + ESLint 자동 수정
npm run type-check   # vue-tsc 타입 체크
npm run build        # 타입 체크 + 프로덕션 빌드
npm run geo:build    # 지도 기하 데이터 재생성 (scripts/geo/README.md 참고)
```

## 폴더 구조

```
scripts/geo/              # 지도 기하 데이터 생성 스크립트 (Python)
src/
├── data/
│   ├── geo.json          # 생성된 지도 기하 데이터 (직접 수정 금지)
│   ├── geo.ts            # geo.json 타입 래핑 + 경위도 → 지도 좌표 투영
│   ├── places.ts         # 지명(도읍·거점·전투지) 데이터
│   ├── people.ts         # 인물 데이터 (생몰년·자·본관·소속 변천·소개)
│   ├── allegiances.ts    # 인물 소속 세력 목록
│   ├── portraits.ts      # 초상화 예외 지정 (여성·황제·고유 외모)
│   ├── campaigns/        # 전역 재생 데이터 (단계·진군·사건·영역·연의/정사 메모)
│   └── regions.ts        # 13주, 222년 세력, 민족·강·산 라벨
├── types/                # 지도·인물·초상·전역 도메인 타입
├── composables/map/      # 확대·이동, 라벨 배치, 화면 상태
├── composables/campaign/ # 전역 재생 상태, 화살표·사건 좌표 계산
├── components/campaign/  # 전역 목록·타임라인·화살표·사건·단계 설명
├── components/map/       # 지도 캔버스, 툴바, 검색, 상세 패널
├── components/person/    # 인물 목록, 인물 상세, SVG 초상
├── utils/                # 순수 유틸
├── views/MapView.vue     # 지도 페이지
└── theme.ts              # PrimeVue 프리셋
```

## 데이터 기준

- 해안선·강·호수: Natural Earth(퍼블릭 도메인), 오늘날 지형
- 13주 경계: 후한 말 군국 치소를 시드로 삼아 추정한 근사 경계
- 지명 좌표: 오늘날 위치 기준 근사치
- 인물: 생몰년·자·본관·소속 기간은 정사 기준, 소개는 연의 기준. 연의 창작 인물은 `fictional: true`
- 인물의 지도 위치는 대표 거점(`base`) 하나로 표시하고, 색은 대표 세력(`faction`)을 따른다

## 전역 재생

`/campaign/:id?step=n` 주소로 특정 단계를 바로 열 수 있다. 단계마다 진군(`moves`)은 `order` 순서대로 그려지고, 사건(`events`)은 해당 순서의 화살표가 도착할 무렵 나타난다. `territory`는 그 단계가 끝난 뒤의 주별 지배 세력이며, 적지 않은 주는 이전 단계를 이어받는다. 키보드 ←, →, 스페이스로도 조작할 수 있다.

## 다음 단계

- 전역 추가 (반동탁 연합, 적벽, 이릉, 북벌 …): `src/data/campaigns/`에 데이터만 추가하면 된다
- 연도 타임라인 슬라이더와 연도별 세력권
- 인물별 연도별 거점과 이동 경로
- 사건(전투) 데이터와 사건 상세 페이지
