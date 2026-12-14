# Candlelight Interview (가칭) 프로젝트 안내

이 문서는 Claude Code가 이 저장소에서 작업을 이어가기 위한 맥락이다.
최종 갱신: 2026-12-14 (KST).

## 1. 프로젝트 개요

영어 화상면접을 연습하는 개발자용 웹앱이다. 사용자는 목표 회사와 기술 스택을 입력한 뒤, 촛불 켜진 저택에서 해골 초상 면접관과 영어로 말하며 기술면접 7문항을 본다. 통과할 때마다 양피지 지도에서 목표 회사로 한 칸씩 다가간다.

- 설계 문서: `docs/2026-11-29-app-design.md`. 화면, 규칙, 기술 구성의 기준이다. 범위를 바꿀 때는 이 문서를 먼저 고친다.
- 저장소: https://github.com/jomin4/hackathon-kiroween (공개, MIT). 2026-12-14에 `hackathon-kiroween-app`에서 이름을 바꿨다. 옛 주소는 GitHub가 새 주소로 넘겨 준다. 로컬 폴더 이름은 `kiroween`이다.

## 2. 프로젝트의 출발점과 방향 전환

- 이 아이디어는 Kiroween 2026 해커톤(Costume Contest 카테고리: 완성도 높은 으스스한 UI)을 준비하며 나왔다. 2025년 수상작 조사, 주제 선정, 설계가 모두 그 과정에서 이루어졌다. 저장소 이름과 으스스한 테마는 그 흔적이다.
- **2026-12-02 방향 전환**: Kiro 크레딧 승인을 받지 못해 Kiro를 쓰지 않기로 했다. 대회 규정상 Kiro 사용이 필수이므로 **Kiroween에는 제출하지 않는다.** 개인 프로젝트로 계속 개발한다.
- 따라서 대회 마감, 제출물, Kiro 관련 규정은 더 이상 적용되지 않는다. 아이디어와 설계는 그대로 유지한다.

## 3. 역할 분담

| 누가 | 맡는 일 |
|---|---|
| Claude Code | 설계 구체화, **앱 코드 구현**, 테스트, 문서 작성 |
| 사용자 | 방향과 범위 결정, 실제 기기에서 동작 확인(마이크·카메라·소리), 커밋·푸시 승인, 배포 계정과 API 키 준비 |

### 작업 흐름

1. 다음에 만들 기능과 범위를 정한다. 설계 문서와 다르면 문서를 먼저 고친다.
2. Claude Code가 구현하고, 실행해서 직접 확인한다.
3. 사용자가 브라우저에서 동작을 확인한다. 마이크, 카메라, 소리는 사용자가 직접 확인해야 한다.
4. 사용자가 요청하면 커밋하고 푸시한다.

## 4. 작업 원칙

1. API 키와 비밀값은 커밋하지 않는다. 공개 저장소다. `.env.example`만 올린다.
2. 과거 프로젝트의 코드를 복사해 오지 않는다.
3. 제3자 로고나 상표 이미지를 넣지 않는다. 목표 회사는 글자로만 보여 준다.
4. 그림은 코드로 그린 SVG, 소리는 직접 만들거나 CC0 자료만 쓰고 출처를 README에 적는다.
5. 앱 화면 문구는 영어로 쓴다. 영어 면접 연습 앱이기 때문이다. 내부 문서는 한국어로 쓴다.
6. 1차 범위는 설계 문서의 목표(G1~G5)로 제한한다. 새 아이디어는 `docs/phase-2-backlog.md`에 적는다.
7. 커밋과 푸시는 사용자가 요청할 때만 한다.
8. 범위나 규칙을 바꾸는 결정은 사용자에게 확인한다. 구현 세부는 Claude Code가 정하고 무엇을 정했는지 알린다.

## 5. 기술 구성 (설계 문서 7절 요약)

| 부분 | 선택 |
|---|---|
| 프레임워크 | Next.js (App Router) + React + TypeScript |
| 스타일 | Tailwind CSS, 테마 색상은 CSS 변수 |
| 애니메이션 | Framer Motion |
| 음성 | 브라우저 Web Speech API (듣기 `en-US`, 말하기 SpeechSynthesis). 한 모듈에 모은다 |
| AI | 서버 기능 하나: 질문 7개 생성, 답변 판정. **Claude API** 사용(2026-12-03 결정). 키는 서버 환경 변수 `ANTHROPIC_API_KEY`에만 둔다 |
| 저장 | localStorage. 서버 저장 없음 |
| 배포 | Vercel (예정) |

## 6. 개발 환경 (2026-12-02 확인)

| 도구 | 상태 |
|---|---|
| OS | Windows 11, 기본 셸 PowerShell |
| Node.js | v26.13.1 |
| npm | 11.20.0 (패키지 관리자로 사용) |
| git | 2.56.0, `main` 브랜치가 `origin/main`을 추적 |
| GitHub CLI | 2.104.0, `jomin4` 계정으로 로그인됨 |
| Vercel CLI | 설치 안 됨. 배포 단계에서 설치하거나 GitHub 연동으로 배포 |
| pnpm | 설치 안 됨 |

`.gitignore`는 Next.js 기본 항목, `.env*`(`.env.example` 제외), `.superpowers/`를 제외한다.

### 명령과 코드 구조

| 명령 | 용도 |
|---|---|
| `npm run dev` | 개발 서버 (http://localhost:3000). Claude Code에서는 `.claude/launch.json`의 `candlelight-dev`로 띄운다 |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint |

- `src/app/`: 화면과 서버 기능. `globals.css`에 테마 색상 변수(`--manor-*`)와 Tailwind 색상 이름(`manor-*`), 애니메이션이 있다.
- `src/components/`: 화면 부품. 지금은 `Candle.tsx` 하나.
- 글꼴: 제목 IM Fell English(`font-display`), 본문 EB Garamond. 둘 다 `next/font/google`로 불러온다.
- `AGENTS.md`는 Next.js가 만들고 `next dev`가 다시 써넣는 파일이다. Next.js 16은 이전 버전과 달라진 점이 많으니, 새 기능을 쓰기 전에 `node_modules/next/dist/docs/`의 해당 문서를 먼저 읽는다.
- `next.config.ts`에 `cacheComponents`가 켜져 있다(생성 시 기본값). 요청마다 달라지는 값을 읽는 서버 기능을 만들 때 관련 문서를 확인한다.

## 7. 현재 상태와 다음 할 일

### 완료

- [x] 아이디어 선정과 설계 문서 승인 (2026-11-29)
- [x] 면접 화면 분위기 확정: 촛불 저택 (목업: `docs/mockups/interview-screen-moods.html`의 B 시안)
- [x] GitHub 저장소와 로컬 git 연결 (2026-11-30)
- [x] Kiro 관련 문서와 설정 정리, 개인 프로젝트로 전환 (2026-12-02)

- [x] 구현 1단계: 프로젝트 뼈대 (2026-12-03). Next.js 16.5, React 19.3, Tailwind CSS 4.3, Framer Motion. 테마 색상 변수와 글꼴 적용, 임시 첫 화면. 린트와 빌드 통과

- [x] 첫 커밋과 푸시, 저장소 이름을 `hackathon-kiroween`으로 변경 (2026-12-14)

### 다음

- [ ] **구현 2단계 (여기서 이어 간다)**: 화면 3개(시작, 면접, 결말)의 정적 배치. 가짜 데이터로 설계 문서 5절의 배치를 그린다. 면접 화면은 왼쪽 약 70% 사용자 카메라 자리, 오른쪽 위 해골 초상 면접관, 오른쪽 아래 사각 양피지 지도. 촛불 7개는 `Candle.tsx`를 쓴다
- [ ] 구현 3단계: 텍스트 입력으로 면접 진행 흐름(재시도, 촛불 꺼짐, 결말 분기)
- [ ] 음성 듣기·말하기와 카메라
- [ ] AI 연결과 실패 대비
- [ ] 지도·촛불 연출, 으스스함 단계, 소리
- [ ] 배포

### 미정

- 앱 이름 (가칭 "Candlelight Interview")
- Claude API에서 쓸 모델 (AI 연결 단계에서 정한다)

## 8. 문서 목록

| 파일 | 내용 |
|---|---|
| `docs/2026-11-29-app-design.md` | 설계 문서 (기준) |
| `docs/phase-2-backlog.md` | 2차 개발 후보: 다른 언어, 칠판 면접, 배경 테마 선택(달빛 묘지), 데스크톱 앱 |
| `docs/mockups/interview-screen-moods.html` | 면접 화면 분위기 시안 두 가지 |
| `docs/research/kiroween-2025-winners.md` | 해커톤 준비 때 조사한 2025 수상작 목록. 아이디어의 배경 자료 |
| `docs/research/kiroween-2025-winners-deep-dive.md` | 주요 수상작의 영상·저장소 조사. 화면 규모와 연출 수준의 참고 자료. Kiro 사용법 부분은 더 이상 해당 없음 |
