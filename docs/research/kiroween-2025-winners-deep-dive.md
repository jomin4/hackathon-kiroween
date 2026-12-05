# Kiroween 2025 수상작 심층 조사: 영상, 소스, Kiro 사용 흔적

> **2026-12-02 메모**: 이 문서는 해커톤 참가를 준비하던 때의 조사 기록이다. 이후 Kiro를 쓰지 않고 대회에 제출하지 않기로 했다. 화면 규모, 연출 수준, 소개 영상 구성(2~4절, 6절의 저장소 구조, 7절의 기능 범위)은 지금도 참고할 수 있다. `.kiro` 구성과 Kiro 활용에 관한 부분(5절, 6절 일부, 7절의 "Kiro 활용 흔적")은 더 이상 해당하지 않는다.

- 조사일: 2026-11-29 (KST)
- 대상: [kiroween-2025-winners.md](kiroween-2025-winners.md)의 3절·4절에 있는 19개 작품 ("그 밖의 수상 표시 작품" 43개는 제외)
- 용도: (1) 기능 범위를 정할 때, (2) 데모 영상을 만들 때, (3) Kiro 활용 설명서를 쓸 때 참고
- 내부 조사 메모이며 제출 자료가 아니다.

## 1. 조사 방법과 한계

| 항목 | 방법 | 한계 |
|---|---|---|
| 링크 | 각 작품의 Devpost 페이지에서 영상·저장소·앱 링크 수집 | Devpost에 저장소 링크가 없는 작품이 있다 (Seance, Faxi, Splice, Chimera) |
| 영상 | YouTube 페이지에서 제목·길이·조회수 확인 | 영상을 직접 시청하지 않았다. 화면 구성, 편집, 음악은 확인하지 못했다 |
| 영상 구성 | 2개 영상의 자동 생성 자막을 읽어 시간대별로 정리 | 자동 자막이라 오인식이 있다 (Kiro가 "Kero", "Kira" 등으로 표기됨) |
| 소스 | GitHub API로 공개 저장소의 파일 목록과 `.kiro` 폴더 확인 | 코드 품질은 검토하지 않았다. 저장소 2개는 접근 불가 |
| `.kiro` 내용 | SpookBnB 한 작품만 파일 내용까지 읽음 | 나머지는 파일 이름과 개수만 확인 |

- 조회수는 조사일 기준이다.
- 2025년 대회의 영상 길이 규정은 확인하지 않았다. 2026년 규정은 "3분 미만"이다.
- 2025년 수상작의 `.kiro` 파일 형식은 당시 Kiro IDE 기준이다. 2026년 Kiro CLI가 같은 형식을 쓰는지는 공식 문서에서 따로 확인해야 한다.

## 2. 작품별 링크

| 상 | 작품 | 데모 영상 | 저장소 | 앱 |
|---|---|---|---|---|
| 종합 1위 | InteractionKit | [YouTube](https://www.youtube.com/watch?v=FHMdbhIxMt4) | [Harpita-P/Kiro-InteractionKit](https://github.com/Harpita-P/Kiro-InteractionKit) | 없음 (Python 템플릿) |
| 종합 2위 | UnitSet | [YouTube](https://www.youtube.com/watch?v=Fo9IyXTqRNA) | AdithyaVardhanReddyM/unit-set-design (접근 불가, 404) | [unitset.in](https://unitset.in/) |
| 종합 3위 | SpookBnB | [YouTube](https://www.youtube.com/watch?v=6EIi0rokiBo) | [Abel1011/SpookBnB](https://github.com/Abel1011/SpookBnB) (GitHub 검색으로 찾음) | [spook-bn-b.vercel.app](https://spook-bn-b.vercel.app/) |
| Best Costume Contest | Seance | 비공개 처리됨 | 찾지 못함 | [seance-three.vercel.app](https://seance-three.vercel.app/) |
| Best Resurrection | Faxi | [YouTube](https://www.youtube.com/watch?v=P815zFoZgEY) | Devpost에 링크 없음 | [qa.faxi.jp/en](https://qa.faxi.jp/en) |
| Best Frankenstein | rumorNet | [YouTube](https://www.youtube.com/watch?v=5ei5kdsVJUs) | [madsift/rumornet](https://github.com/madsift/rumornet) | [onrender.com](https://rumornet-dashboard-latest.onrender.com/) |
| Best Skeleton Crew | Impulse Kit | [YouTube](https://www.youtube.com/watch?v=QDrQQLuOpkQ) | [nightowl2626/go-no-go](https://github.com/nightowl2626/go-no-go) (GitHub Pages 주소로 추정) | [github.io](https://nightowl2626.github.io/go-no-go/) |
| Best Startup | Splat-n-Treat | [YouTube](https://www.youtube.com/watch?v=QJFAIPCnAI4) | [yosun/splat_n_treat](https://github.com/yosun/splat_n_treat), [yosun/worldnotes](https://github.com/yosun/worldnotes) | CloudFront 2곳 |
| Influencer Judges' Choice | BlueKai | [YouTube](https://www.youtube.com/watch?v=aQAQOIzGeAo) | [kevinl95/BlueKai](https://github.com/kevinl95/BlueKai) | [bluekai.app](https://www.bluekai.app/) |
| Social Blitz | Type To Death | [YouTube](https://www.youtube.com/watch?v=_LKAiiURDtQ) | [BlackWolf0x/type-to-death](https://github.com/BlackWolf0x/type-to-death) | [vercel.app](https://type-to-death.vercel.app/) |
| Social Blitz | Splice | [YouTube](https://www.youtube.com/watch?v=yoMH-pStc9k) | Devpost에 링크 없음 | [splice.darhlapps.dev](https://splice.darhlapps.dev/) |
| Social Blitz | Zombie Blaster | [YouTube](https://www.youtube.com/watch?v=-KSkFKOxOog) | colehorsman/zombie_game (접근 불가, 404) | 없음 |
| Blog Post | Dark Ledger | [YouTube](https://www.youtube.com/watch?v=mH51mZSfwuE) | [anbusan19/DarkLedger](https://github.com/anbusan19/DarkLedger) | [vercel.app](https://darkledger.vercel.app/) |
| Blog Post | Chimera | [YouTube](https://www.youtube.com/watch?v=VnbBj7TnJQw) | Devpost에 링크 없음 | [fly.dev](https://chimerakiro.fly.dev/) |
| Blog Post | Sentinel | [YouTube](https://www.youtube.com/watch?v=rtnC3eZTQUQ) | [vivekjain488/Sentinel](https://github.com/vivekjain488/Sentinel) | [vercel.app](https://sentinel-asvj.vercel.app/) |
| Blog Post | Haunted House Party | [YouTube](https://www.youtube.com/watch?v=V9wGzepJV94) | [AmyXandra/hauntedHouseParty](https://github.com/AmyXandra/hauntedHouseParty) | [vercel.app](https://haunted-house-party.vercel.app/) |
| Blog Post | ELIZA EXHUMED | [YouTube](https://www.youtube.com/watch?v=DGwRxFPwgEc) | [Ntombizakhona/eliza-exhumed](https://github.com/Ntombizakhona/eliza-exhumed) | [onrender.com](https://eliza-exhumed.onrender.com/) |
| Blog Post | Haunted Portfolio | 삭제됨 | [Ark2044/haunted-portfolio](https://github.com/Ark2044/haunted-portfolio) | [netlify.app](https://haunted-portfolio.netlify.app/) |
| Blog Post | The Digital Exorcist | 삭제됨 | [amerahmady2018-spec/digital-exorcist](https://github.com/amerahmady2018-spec/digital-exorcist) | [vercel.app](https://digital-exorcist-webdemo.vercel.app/) |

앱 링크가 지금도 동작하는지는 확인하지 않았다.

## 3. 데모 영상 데이터

| 작품 | 영상 제목 | 길이 | 조회수 | 비고 |
|---|---|---|---|---|
| InteractionKit | InteractionKit - Build awesome gesture-powered apps with Kiro | 2:52 (172초) | 1,872 | |
| UnitSet | UnitSet Demo \| Kiroween \| Submission | 4:08 (248초) | 361 | 3분 초과 |
| SpookBnB | SpookBnB: When Dark Mode Gets TRULY Dark \| Built with Kiro AI | 3:00 (180초) | 1,021 | 설명란에 기능 4가지 요약 |
| Seance | 확인 불가 | 확인 불가 | 확인 불가 | 비공개 동영상 |
| Faxi | Faxi | 2:59 (179초) | 558 | |
| rumorNet | rumorNet: Multilingual Misinformation Detection | 3:42 (222초) | 393 | 3분 초과 |
| Impulse Kit | Kiroween hackathon submission | 2:45 (165초) | 411 | |
| Splat-n-Treat | worldnotes - splat'n'treat | 1:22 (82초) | 315 | 가장 짧음 |
| BlueKai | BlueKai - BlueSky on a flip phone! | 2:31 (151초) | 411 | |
| Type To Death | A Horror Typing Game Where Blinking Kills You \| Made with Kiro | 2:31 (151초) | 243 | 제목이 콘셉트 한 문장 |
| Splice | Splice - Kiroween Hackathon Demo | 3:20 (200초) | 117 | 3분 초과 |
| Zombie Blaster | Zombie Blaster | 2:54 (174초) | 93 | |
| Dark Ledger | DarkLedger - COBOL Based Payroll Engine powered by Base | 2:50 (170초) | 76 | |
| Chimera | Chimera- Demon that feeds on your digital footprint \| Kiroween 2025 \| Frankenstein Track | 3:26 (206초) | 52 | 3분 초과 |
| Sentinel | Sentinel | 2:09 (129초) | 69 | |
| Haunted House Party | kiro image | 2:11 (131초) | 169 | |
| ELIZA EXHUMED | ELIZA EXHUMED:: Resurrecting 1966 AI \| Built With Kiro Powered By Amazon Nova | 7:46 (466초) | 100 | 3분 초과 |
| Haunted Portfolio | 확인 불가 | 확인 불가 | 확인 불가 | 삭제됨 |
| The Digital Exorcist | 확인 불가 | 확인 불가 | 확인 불가 | 삭제됨 |

### 영상 길이 요약

| 구분 | 값 |
|---|---|
| 길이를 확인한 영상 | 16개 |
| 3분 이하 | 11개 |
| 3분 초과 | 5개 (UnitSet, rumorNet, Splice, Chimera, ELIZA EXHUMED) |
| 종합상·카테고리상 수상작(확인된 7개)의 길이 | 82초 ~ 248초, 그중 4개가 165~180초 |

3분을 넘긴 수상작이 있었지만, 2026년 규정은 "3분 미만"이라고 명시하므로 우리 영상은 3분 안에 끝낸다. 심사위원이 3분 이후를 보지 않을 수 있다.

## 4. 영상 구성 분석 (자막 기준)

### SpookBnB (종합 3위, 3:00)

| 시간 | 길이 | 내용 |
|---|---|---|
| 0:00 ~ 0:23 | 23초 | 한 문장 훅("숙소 예약 사이트가 무서운 비밀을 숨기고 있다면?")과 핵심 질문("다크 모드가 진짜 공포가 된다면?") |
| 0:23 ~ 0:58 | 35초 | Kiro 스펙: 요구사항·설계·태스크를 자동 생성해 첫날부터 로드맵 확보, React 구조 스캐폴딩 |
| 0:58 ~ 1:21 | 23초 | 바이브 코딩으로 반복 개선한 사례 (리뷰 영역이 퍼즐로, CTA가 탈출 포털로 발전) |
| 1:21 ~ 1:44 | 23초 | Kiro 훅: 스페인어 주석 자동 번역, console.log 자동 제거 |
| 1:44 ~ 2:38 | 54초 | 실제 시연: 라이트 모드 → 다크 모드 전환 → 손전등 → 퍼즐 3종 → 탈출 |
| 2:38 ~ 3:00 | 22초 | 마무리: Kiro가 개발 파트너였다는 메시지 |

Kiro 설명에 약 81초, 제품 시연에 약 54초를 썼다.

### InteractionKit (종합 1위, 2:52)

| 시간 | 길이 | 내용 |
|---|---|---|
| 0:00 ~ 0:34 | 34초 | 문제 제기: 해커톤 현장에서 본 불편 (컴퓨터 비전 앱 제작이 느리고 AI가 없는 함수를 지어냄) |
| 0:34 ~ 0:58 | 24초 | 해결책 소개: InteractionKit이 무엇인지 |
| 0:58 ~ 1:52 | 54초 | Kiro 기능별 사용법: 스티어링 문서 → 훅 3개 → Context7 MCP로 문서 실시간 참조 |
| 1:52 ~ 2:36 | 44초 | 스펙으로 만든 데모 앱 2개 시연 |
| 2:36 ~ 2:52 | 16초 | 마무리와 GitHub 안내 |

### 두 영상의 공통점

| 관찰 | 내용 |
|---|---|
| 도입 | 첫 20~35초 안에 "무엇을, 왜"를 한 문장으로 말한다 |
| Kiro 비중 | 영상의 3분의 1 이상을 Kiro 사용 설명에 쓴다 |
| Kiro 기능 | 스펙, 스티어링, 훅을 각각 이름을 불러 구체적 사례와 함께 보여 준다 |
| 내레이션 | 처음부터 끝까지 영어 내레이션이 있다 |
| 길이 | 3분에 거의 맞춘다 |

## 5. 저장소의 `.kiro` 구성

접근 가능한 저장소 13개 작품(저장소 14개)을 확인했다. Splat-n-Treat는 저장소가 2개이고 `.kiro` 구성이 같다.

| 작품 | 상 | 스펙 수 | 스티어링 파일 | 훅 | MCP 설정 | 전체 파일 수 | 라이선스 |
|---|---|---|---|---|---|---|---|
| InteractionKit | 종합 1위 | 2 | 5 (product, structure, tech, game-development, testing) | 3 | 있음 | 82 | MIT |
| SpookBnB | 종합 3위 | 1 | 3 (product, structure, tech) | 1 | 있음 (비어 있음) | 97 | MIT |
| rumorNet | Best Frankenstein | 3 | 8 (행동 규칙 위주) | 1 | 없음 | 126 | MIT |
| Impulse Kit | Best Skeleton Crew | 3 | 3 (product, structure, tech) | 0 | 없음 | 116 | Apache-2.0 |
| Splat-n-Treat | Best Startup | 3 | 3 (product, structure, tech) | 1 | 없음 | 64 / 89 | 없음 |
| BlueKai | Influencer Judges' Choice | 2 | 0 | 0 | 없음 | 267 | Apache-2.0 |
| Type To Death | Social Blitz | 29 | 8 | 1 | 있음 | 1,835 | MIT |
| Dark Ledger | Blog Post | 4 | 3 (product, structure, tech) | 1 | 없음 | 71 | 없음 |
| Sentinel | Blog Post | 1 | 0 | 0 | 없음 | 94 | MIT |
| Haunted House Party | Blog Post | 3 | 3 (product, structure, tech) | 2 | 없음 | 297 | MIT |
| ELIZA EXHUMED | Blog Post | 1 | 0 | 0 | 없음 | 43 | 없음 |
| Haunted Portfolio | Blog Post | 1 | 1 (coding-standards) | 2 | 없음 | 59 | MIT |
| The Digital Exorcist | Blog Post | 7 | 3 (product, structure, tech) | 2 | 있음 | 216 | MIT |

### `.kiro` 사용 요약

| 항목 | 13개 작품 중 |
|---|---|
| 스펙이 1개 이상 | 13개 (전부) |
| 스티어링 파일이 있음 | 10개 |
| `product.md` + `structure.md` + `tech.md` 3종 구성 | 7개 |
| 훅이 있음 | 9개 |
| MCP 설정 파일이 있음 | 4개 |
| 종합상·카테고리상 수상작 5개 중 스펙과 스티어링을 모두 갖춤 | 5개 (전부) |
| 종합상·카테고리상 수상작 5개 중 훅이 있음 | 4개 (Impulse Kit 제외) |

스펙 개수는 대부분 1~4개였다. Type To Death(29개)만 크게 많았다.

### 훅의 용도

| 작품 | 훅 이름 | 용도 (이름 기준 추정 포함) |
|---|---|---|
| InteractionKit | auto-integrate-hand/face/head-gesture | 새 제스처를 자동으로 통합 |
| SpookBnB | code-cleanup-on-save | 저장 시 주석 번역, console.log 제거, 정적 콘텐츠 분리 제안 |
| rumorNet | python-auto-enable | Python 환경 자동 활성화 |
| Splat-n-Treat | code-quality-analyzer | 코드 품질 분석 |
| Type To Death | spec-traceability-check | 스펙과 구현의 추적성 점검 |
| Dark Ledger | cobol_stitcher.py | COBOL 연결 스크립트 |
| Haunted House Party | cleanup-tests-hook, asset-test-cleanup-hook | 테스트 정리 |
| Haunted Portfolio | accessibility-check, spooky-commit | 접근성 점검, 커밋 메시지 꾸미기 |
| The Digital Exorcist | lint-on-save, poltergeist-check | 저장 시 린트, 자체 점검 |

## 6. SpookBnB `.kiro` 상세 (파일 내용 확인)

Costume Contest 지원작이고 프런트엔드 전용이라 우리 프로젝트와 조건이 가장 비슷하다.

### 저장소 구조

| 경로 | 내용 |
|---|---|
| `.kiro/specs/spookbnb-landing/` | `requirements.md`, `design.md`, `tasks.md` |
| `.kiro/steering/` | `product.md`, `structure.md`, `tech.md` |
| `.kiro/hooks/` | `code-cleanup-on-save.kiro.hook` |
| `.kiro/settings/` | `mcp.json` (서버 등록 없음) |
| `app/` | `layout.js`, `page.js`, `globals.css` (페이지 1개) |
| `components/effects/` | 손전등 오버레이, 다크 모드 전환, 커서 궤적, 유령 텍스트 등 7개 |
| `components/providers/` | Theme, Audio, Escape 컨텍스트 3개 |
| `components/sections/` | Hero, Features, Rooms, Reviews, NightView, CTA 6개 |
| `components/ui/` | 모달과 카드 7개 |
| `components/hooks/` | 마우스 위치, 효과음, 예약 폼 저장 3개 |
| `data/content.js` | 모든 문구와 데이터 |
| `scripts/` | 이미지 압축, 효과음 생성 스크립트 |

전체 파일 97개, 페이지 1개짜리 랜딩 페이지 규모다.

### 파일별 형식

| 파일 | 형식과 분량 |
|---|---|
| `requirements.md` | 소개 → 용어집 → 요구사항 8개. 각 요구사항은 User Story 한 줄과 "WHEN ... THEN the application SHALL ..." 형식의 수용 기준 여러 줄 |
| `tasks.md` | 250줄. Phase → 번호 붙은 태스크 → 하위 태스크 → 구현 메모 → `_Requirements: 1.1, 1.2_` 형식의 요구사항 참조. 완료 항목은 `[x]` |
| `product.md` | 약 20줄. 제품 한 줄 소개, 핵심 콘셉트, 주요 기능 8개 |
| `tech.md` | 약 35줄. 프레임워크, 스타일링, 주요 라이브러리, 프로젝트 패턴, 명령어, 경로 별칭, 오디오 자산 위치 |
| `*.kiro.hook` | JSON. `name`, `description`, `when`(type: `fileEdited`, 파일 패턴), `then`(type: `askAgent`, 프롬프트) |

## 7. 우리 프로젝트에 적용할 점

### 기능 범위

| 기준 | 수상작에서 본 수준 | 우리 기준 제안 |
|---|---|---|
| 페이지 수 | SpookBnB는 1개 | 1~2개 화면 |
| 백엔드 | Costume Contest 상위작은 없음 | 없음. 상태는 localStorage |
| 핵심 장치 | 작품당 1개 (손전등, 책장 넘기기) | 대표 인터랙션 1개에 집중 |
| 보조 요소 | 소리, 전환 애니메이션, 숨은 요소 | 소리와 전환 효과는 필수로 넣는다 |
| 스펙 수 | 대부분 1~4개 | 1~3개 |
| 요구사항 수 | SpookBnB는 8개 | 6~10개 |

### 데모 영상 (3분 미만)

| 구간 | 권장 길이 | 내용 |
|---|---|---|
| 훅 | 20초 | 콘셉트를 한 문장 질문으로 |
| 제품 시연 | 60~70초 | 대표 인터랙션을 실제 화면으로 |
| Kiro 사용 | 60~70초 | 스펙, 스티어링, 훅을 각각 화면과 함께 |
| 마무리 | 15초 | 한 줄 요약과 링크 |

- 제목에 콘셉트를 담는다. 조회수 상위 영상은 제목만으로 무엇인지 알 수 있었다.
- 영어 내레이션을 넣는다.
- 영상은 심사가 끝날 때까지 공개 상태로 둔다. 수상작 중 3개가 지금은 비공개·삭제 상태다.

### Kiro 활용 흔적

| 항목 | 준비할 것 |
|---|---|
| 스펙 | `requirements.md`, `design.md`, `tasks.md`를 Kiro가 생성하게 하고, 기능이 바뀌면 갱신한다 |
| 스티어링 | `product.md`, `structure.md`, `tech.md` 3종을 기본으로 한다 |
| 훅 | 실제로 쓸모 있는 것 1~2개 (예: 저장 시 정리, 접근성 점검) |
| MCP | 필수는 아니다. 종합 1위작은 문서 참조용으로 썼다 |
| 기록 | 요청문과 결과를 그때그때 남겨 설명서와 영상의 재료로 쓴다 |

2026년 Kiro CLI에서 위 파일들이 어떤 경로와 형식으로 만들어지는지는 구현 전에 공식 문서로 확인한다.
