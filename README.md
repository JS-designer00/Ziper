# Ziper
제품 Ziper를 소개하는 퍼블리싱 화면입니다.

## 실행
- `index.html`을 브라우저에서 연다. 서버·빌드·외부 연결 없이 `file://`로 동작한다.
- 시연 바로가기: `index.html#demo` (웹 섹션 11~14)
- 주소 옵션: `?enable=10` 디자인 시스템 섹션(기본 비활성) 켜기 · `?disable=13` 특정 섹션 끄기 (쉼표로 여러 개)
- 움직임 줄이기 설정이나 자바스크립트가 꺼진 환경에서는 모든 내용이 처음부터 보이고, 히어로는 마지막 장면(심볼과 워드마크)으로 시작한다.

## 구조
| 경로 | 내용 |
|---|---|
| `index.html` | 20개 웹 섹션 배치. 섹션마다 `<!-- ===== 번호 · #앵커 ===== -->` 표시 |
| `assets/content/` | 화면 문구와 데이터. 배치와 분리되어 있다 |
| `assets/css/tokens.css` | 1920 기준 글자·간격·색 값. 디자인 확정 시 이 파일의 값만 바꾼다 |
| `assets/css/base.css` · `ui.css` | 공통 구조와 진입 공개 규칙, 제품 사본 공통 부품(배지·버튼·카드·작업 기록) |
| `assets/css/sections/` · `assets/js/sections/` | 섹션별 배치와 동작 |
| `assets/js/sections/01-hero-frames.js` | 히어로 장면 좌표(디자인 Figma에서 옮김) |
| `assets/img/` | 디자인 담당 SVG 인수인계 v1 (`symbol/` · `wordmark/` · `zipper/` · `bubble/` · `icon/`). 같은 이름으로 덮어쓰면 교체된다. 워드마크는 최종 로고 승인 전 조판 시안 |
| `assets/fonts/` | Pretendard 400·500·600 부분 글꼴 (SIL OFL 1.1, 라이선스 파일 동봉). 500은 말풍선 전용 |
| `tools/bake_copy.py` | 선택 도구. 문구를 `index.html`에 미리 써 둔다(JS가 꺼졌을 때 대비) |
| `deploy-check.html` | 기존 `index.html`(배포 확인용) 보존본 |

## 움직임 규칙
- 스크롤을 막거나 가로채지 않는다. 장면은 스크롤 위치로만 바뀌고, 위로 올리면 되돌아간다. 자동 스크롤·강제 대기 없음.
- 히어로는 처음 열 때 한 번 재생한다(약 8초). 재생 중에도 바로 내려갈 수 있다.
- 모든 섹션에 같은 진입 효과를 주지 않는다. 내용이 바뀌는 곳에만 변화가 있다.
  - 09 손끝이 ‘VIP 회원’을 짚음
  - 11 원문과 요청 항목 대응
  - 12 AI 근거와 미확인 조건
  - 13 PM 직접 발송·결정
  - 14 R-3 한 줄과 17시간
  - 15 가정 → 확정 조건
  - 16 일정 분리와 36 → 38시간
  - 19 정산 3행 → 대화 → 초안
  - 20 질문 회수 → 브랜드
- `[data-step]` 요소가 기준선(기본 화면 70%, `data-line`으로 변경)을 지나면 `.is-reached`가 붙는다.
- 11~14의 8단계(s03~s07b)는 `data-state`로 표시하며 현재 단계는 `html[data-demo-state]`에 남는다.

## 문구 고치기
- 섹션 제목·본문·표시·추가 문구: `assets/content/sections.js` (기획 담당 `sections.json`과 같은 형식)
- 표·단계·과제·출처, 히어로 말풍선: `assets/content/details.js`
- 시연 화면 문구, 작업 기록 9행, 8단계 목록: `assets/content/demo.js`
- 목차·에셋 경로·섹션 번호 표시: `assets/content/site.js`

파일만 고쳐도 화면에 반영된다. JS가 꺼진 환경까지 맞추려면 `python3 tools/bake_copy.py`를 실행한다.
새 `sections.json`을 받으면 `python3 tools/bake_copy.py --sections 경로/sections.json`.
