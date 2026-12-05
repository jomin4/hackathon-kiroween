# Kiroween 2025 수상작 정리

> **2026-12-02 메모**: 이 문서는 해커톤 참가를 준비하던 때의 조사 기록이다. 이후 Kiro를 쓰지 않고 대회에 제출하지 않기로 했다. 아이디어가 어디서 나왔는지 보여 주는 배경 자료로 보관하며, 아래의 "Kiroween 2026", "우리 프로젝트" 관련 서술은 당시 기준이다.

- 조사일: 2026-11-29 (KST)
- 출처: [Kiroween 2025 프로젝트 갤러리](https://kiroween-2025.devpost.com/project-gallery) 및 각 작품의 Devpost 페이지
- 용도: Kiroween 2026 아이디어 선정을 위한 참고 자료 (내부 조사 메모, 제출 자료 아님)
- Kiroween 2026 출품작 갤러리는 조사일 기준 비공개라 포함하지 못했다.

## 1. 대회 규모

| 항목 | 2025 | 2026 (조사일 기준) |
|---|---|---|
| 참가 등록 | 4,956명 | 20,227명 |
| 출품작 | 747개 | 비공개 |
| 갤러리에 수상 표시가 붙은 작품 | 62개 | 미정 |

## 2. 조사 범위와 한계

| 구분 | 작품 수 | 확인한 내용 |
|---|---|---|
| 상 종류와 스택까지 확인 | 19개 | 작품 페이지에서 수상 내역과 Built With 확인 |
| 그중 설명문 전체를 읽음 | 2개 | Seance, SpookBnB |
| 이름과 한 줄 설명만 확인 | 43개 | 갤러리 목록에서만 확인, 상 종류 미확인 |

- 실제 앱과 데모 영상은 열어 보지 않았다.
- 이전 대화에서 "24개의 상을 확인했다"고 말했으나, 다시 세어 보니 19개다.

## 3. 종합상 및 카테고리상

| 상 | 작품 | 한 줄 설명 | 스택 (Built With) |
|---|---|---|---|
| 종합 1위 | [InteractionKit](https://devpost.com/software/kiro-interactionkit) | 손동작으로 조작하는 게임·앱 제작 도구 | computer-vision, kiro, mediapipe, motion-tracking, pygame, python |
| 종합 2위 | [UnitSet](https://devpost.com/software/unitset) | 캔버스, AI, 코드, 라이브 샌드박스를 합친 UI 제작 도구 | agentkit, canvas, clerk, convex, e2b, inngest, nextjs, react, shadcn, tailwind, typescript |
| 종합 3위 | [SpookBnB](https://devpost.com/software/spookbnb-when-dark-mode-gets-truly-dark) | 다크 모드를 켜면 손전등으로 탐색하는 공포 방탈출로 바뀌는 숙소 예약 사이트 | framer, nextjs, tailwindcss |
| Best Costume Contest | [Seance](https://devpost.com/software/seance) | 세계 지도에서 나라를 골라 책장을 넘기며 푸는 민담·역사 퀴즈 | typescript (본문 기준: Next.js 16, React 19, Three.js, react-pageflip, Tailwind CSS 4) |
| Best Resurrection + Influencer Judges' Choice | [Faxi](https://devpost.com/software/faxi-16iecy) | 손글씨 팩스를 AI가 이메일·예약·주문으로 바꿔 주는 노인용 서비스 | amazon-web-services, bullmq, docker, ecs, gemini, mcp, node.js, playwright, postgresql, redis, s3, ses, stripe, telnyx |
| Best Frankenstein | [rumorNet](https://devpost.com/software/rumornet) | 100개 이상 언어에서 문화적 맥락을 분석해 허위 정보를 탐지 | amazon-web-services, bedrock, kiro, strands |
| Best Skeleton Crew + Most Creative | [Impulse Kit](https://devpost.com/software/impulse-kit) | "Tap the good, ignore the bad, learn fast." | css, html, javascript, kiro |
| Best Startup Project | [Splat-n-Treat - WorldNotes](https://devpost.com/software/splat-n-treat) | AI 3D 공간용 Notion (가우시안 스플랫 기반 공간 CMS) | amazon-web-services, blender, cloudfront, cognito, javascript, kiro, python, react, s3, sparkjs, three |

## 4. 보너스상 (확인한 작품)

| 상 | 작품 | 한 줄 설명 | 스택 (Built With) |
|---|---|---|---|
| Influencer Judges' Choice | [BlueKai](https://devpost.com/software/bluekai-bluesky-on-a-flip-phone) | KaiOS 피처폰용 BlueSky 클라이언트 | babel, css, gecko, html, javascript, kaios, kiro, preact, webpack |
| Social Blitz | [Type To Death](https://devpost.com/software/type-to-death) | 압박감 속에서 타자 실력을 기르는 몰입형 학습 | anthropic-ai-sdk, convex, fmod, googlemediapipe, kiro-ide, nextjs, react, recraft, shadcn, tailwind, typescript, unity, zustand |
| Social Blitz | [Splice](https://devpost.com/software/splice-4vc35t) | OpenAPI 스펙을 목 서버와 SDK로 변환 | axios, docker, framer-motion, heroui, next.js-16, openapi-generator, prism, railway, react-19, tailwind-css, typescript, vitest |
| Social Blitz | [Zombie Blaster](https://devpost.com/software/zombie-blaster) | AWS 클라우드 계정 정리를 8비트 좀비 게임으로 만든 보안 도구 | amazon-web-services, api, identity, kiro, pygame, python, sast, sonrai |
| Blog Post | [Dark Ledger](https://devpost.com/software/dark-ledger) | COBOL로 검증하고 Base에서 정산하는 급여 엔진 | cobol, coinbase, python, react |
| Blog Post | [Chimera](https://devpost.com/software/chimera-tf2ues) | 디지털 발자국을 이어 붙인 으스스한 프로필 | elevenlabs, framer-motion, raindrop, react, strands-agents, vite |
| Blog Post | [Sentinel](https://devpost.com/software/sentinel-uxz0ni) | 문제가 커지기 전에 잡아내는 AI | (확인 못 함) |
| Blog Post | [Haunted House Party](https://devpost.com/software/haunted-house-party) | 문을 두드리면 무작위 3D 미니게임이 열리는 Three.js 체험 | kiro, react-three, three.js |
| Blog Post | [ELIZA EXHUMED](https://devpost.com/software/eliza-exhumed) | 1966년 챗봇 ELIZA를 유령 CRT 터미널에서 2025년 AI와 나란히 비교 | bash, bedrock, chart.js, css3, express.js, html5, javascript, jest, nova, openai, three.js, typescript |
| Blog Post | [Haunted Portfolio](https://devpost.com/software/terminal-haunt) | 인터랙티브 애니메이션이 들어간 으스스한 개발자 포트폴리오 | framer-motion, howler.js, react, tailwindcss, typescript, vite |
| Blog Post | [The Digital Exorcist](https://devpost.com/software/the-digital-exorcist) | 파일 정리를 퇴마 사냥 게임으로 바꾼 도구 | electron, fast-check, framer-motion, kiro, node.js, react-18, tailwind-css, typescript, vite, vitest, zustand |

## 5. 그 밖의 수상 표시 작품 (상 종류 미확인)

갤러리에 수상 리본이 붙어 있으나 어떤 상인지 확인하지 않은 작품이다. 한 줄 설명이 비어 있는 칸은 조사 중 수집하지 못한 것이다.

| 작품 | 한 줄 설명 |
|---|---|
| [donutamagotchi](https://devpost.com/software/donutamagotchi) | ETH로 먹이를 주고 토큰을 받는 가상 펫 |
| [Frankenbook](https://devpost.com/software/frankenbook) | 간단한 빈칸 채우기 프롬프트로 어린이 책 생성 |
| [PRANKIX](https://devpost.com/software/prankix) | AI 게임 6종과 맞춤 게임 생성기 |
| [Lowkeygenius](https://devpost.com/software/lowkeygenius) | 어떤 주제든 개인화된 강의를 생성하는 "교육용 Spotify" |
| [Kiroween Hackathon](https://devpost.com/software/kiroween-hackathon-2xvhiq) | "Spooky fun!" |
| [Champa](https://devpost.com/software/champa) | Gmail, Slack, 캘린더를 통합하고 우선순위를 매기는 AI 받은편지함 |
| [Strangler Studio with PHP Migration Tool](https://devpost.com/software/strangler-studio-with-dead-php-migrationtool) | 레거시 PHP 코드 마이그레이션 도구 |
| [Grim Repo](https://devpost.com/software/grim-repo) | GitHub 이슈를 퇴마 콘셉트로 관리 |
| [Poltergeist QA](https://devpost.com/software/poltergeist-qa) | "Summon chaos. Find bugs. Ship confidence" |
| [GeoSpirits](https://devpost.com/software/geospirits) | GeoCities 부활 |
| [GhostPipes](https://devpost.com/software/ghostpipes-yahoo-pipes-reborn-with-ai-intelligence) | Yahoo Pipes를 되살린 시각적 파이프라인 자동화 도구 |
| [SpecterFlow](https://devpost.com/software/specterflow-turn-markdown-specs-into-spooky-living-grimoire) | 마크다운 스펙을 살아 있는 마법서로 변환 (슬러그 기준) |
| [chimeramatrix](https://devpost.com/software/chimeramatrix) | |
| [microapp-parichay](https://devpost.com/software/microapp-parichay) | |
| [FixIt AI Kiroween Edition](https://devpost.com/software/fixit-ai-kiroween-edition) | |
| [AI Protege](https://devpost.com/software/ai-protege) | |
| [Necromaniac](https://devpost.com/software/necromaniac) | |
| [CAPS Chromium AI Plugin Skeleton](https://devpost.com/software/caps-chromium-ai-plugin-skeletton) | |
| [Protocol Resurrection Machine](https://devpost.com/software/protocol-resurrection-machine) | |
| [Time-Bending Horror Journal](https://devpost.com/software/time-bending-horror-journal) | |
| [Spooky User Interface](https://devpost.com/software/spooky-user-interface) | |
| [test-3cmsd4](https://devpost.com/software/test-3cmsd4) | |
| [Agile Planning Tool](https://devpost.com/software/agile-planning-tool) | |
| [NecroOS](https://devpost.com/software/necroos) | |
| [mairucli](https://devpost.com/software/mairucli) | |
| [Legacy Resurrection Studio](https://devpost.com/software/legacy-ressurection-studio) | |
| [Zombie Explorer](https://devpost.com/software/zombie-explorer) | |
| [Blood Stream](https://devpost.com/software/blood-stream) | |
| [DebateMaster-AI](https://devpost.com/software/debatemasterai) | 실시간 음성 대화와 성과 분석을 제공하는 AI 토론 코치 |
| [Soulful Sessions](https://devpost.com/software/soulful-sessions) | 집중 세션을 RPG 모험으로 바꾼 뽀모도로 타이머 |
| [The Spooky Stylist](https://devpost.com/software/the-spooky-stylist) | 핼러윈 의상을 추천하는 AI 가이드 |
| [Death Dealer](https://devpost.com/software/death-dealer) | 악마와 가상의 거래를 하는 몰입형 핼러윈 체험 |
| [Code Canvas](https://devpost.com/software/code-canvas-xe67sh) | 코드베이스의 연결과 패턴을 시각화 |
| [SpamRescue AI](https://devpost.com/software/spamrescue-ai) | 스팸함에 빠진 잠재 고객 메일 구출 |
| [Agent Skeleton Framework](https://devpost.com/software/agent-skeleton-framework) | YAML 설정으로 도메인별 AI 에이전트 구축 |
| [Ghost in the Code](https://devpost.com/software/ghost-in-the-code) | |
| [Spooky Study Buddy](https://devpost.com/software/spooky-study-buddy) | 으스스한 UI의 학습 도우미 |
| [PromptBrain](https://devpost.com/software/promptbrain) | |
| [Necro OS](https://devpost.com/software/necro-os) | |
| [Symphony JS](https://devpost.com/software/symphony-js) | |
| [KiroMotivate](https://devpost.com/software/kiromotivate) | |
| [Spec Tape](https://devpost.com/software/spec-tape-the-ghostly-mixtape-machine) | 유령 믹스테이프 머신 (슬러그 기준) |
| [Agapai AI Assistant](https://devpost.com/software/agapai-ai-assintant) | |

## 6. 상세 분석: Costume Contest 관점의 두 작품

| 항목 | Seance (Best Costume Contest) | SpookBnB (종합 3위, Costume Contest 지원) |
|---|---|---|
| 핵심 콘셉트 | 민담·역사 학습을 분위기 있는 책 읽기 체험으로 | "다크 모드가 진짜로 어두우면 어떨까?" |
| UI의 핵심 장치 | 실제처럼 넘어가는 책장, 세계 지도, 3D 연기 | 커서를 따라다니는 손전등, 같은 페이지의 두 가지 모습 |
| 긴장 요소 | 오답 시 책이 처음으로 되돌아감 | 퍼즐 조각 4개를 모아 탈출, 점프 스케어 |
| 소리 | 부엉이, 늑대, 심장 박동, 책장 넘기는 소리 | 배경 공포 음악, 효과음 |
| 스택 | Next.js 16, React 19, Three.js, react-pageflip, react-simple-maps, Tailwind CSS 4 | Next.js 15, React 19, Tailwind CSS 4, Framer Motion, React Context |
| 백엔드 | 없음 (정적 질문 데이터) | 없음 (localStorage) |
| 배포 | Vercel | Vercel |
| Kiro 스펙 | EARS 형식 요구사항, 태스크 단위 구현 | requirements.md(요구사항 8개), design.md, tasks.md(11단계, 태스크 50개 이상) |
| Kiro 스티어링 | 명시적 지시 없이는 코드를 바꾸지 않게 하는 code-policy 규칙 | tech.md, structure.md, product.md |
| Kiro 훅 | README를 수정할 때마다 자동으로 다듬는 훅 | 저장 시 스페인어 주석과 console.log 제거 |
| 겪은 문제 | 오디오 자동 재생 차단, 페이지 진행 상태 관리, 3D 성능 | 손전등 효과 구현(CSS mask-image), 퍼즐 상태 공유, 오디오 자동 재생 차단 |
| 팀 | 1명 | 1명 (작성자 표기 기준) |

## 7. 인사이트 요약

| 번호 | 관찰 | 우리 프로젝트에 주는 시사점 |
|---|---|---|
| 1 | 수상작은 콘셉트가 한 문장으로 설명된다 | 아이디어를 한 문장 질문으로 먼저 정한다 |
| 2 | 으스스함이 색상이 아니라 조작 방식에 들어 있다 | 생산성 기능을 "어떻게 조작하는가"에서 차별화한다 |
| 3 | Costume Contest 상위작은 백엔드가 없다 | Next.js + Tailwind + 애니메이션 라이브러리 + Vercel 구성을 우선 검토한다 |
| 4 | 소리가 분위기를 만들고, 자동 재생 차단이 공통 문제였다 | 첫 클릭에서 소리를 켜는 흐름을 설계에 넣는다 |
| 5 | Kiro 활용 설명에 스펙·스티어링·훅의 실제 사례가 들어 있다 | 세 기능을 모두 쓰고, 요청과 결과를 그때그때 기록한다 |
| 6 | 고딕풍 할 일 관리, RPG식 뽀모도로, 으스스한 공부 도우미는 이미 여럿 있었다 | 같은 조합은 피하거나 조작 방식으로 확실히 구분한다 |
| 7 | 2026년 참가 등록이 2025년의 약 4배다 | 완성도와 데모 영상의 첫인상이 더 중요해진다 |
