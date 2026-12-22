/*
Ziper 발표 · 섹션별 세부 문구 (통합 제작본 (7) 기준)
  - 표·단계·과제·출처처럼 구조가 있는 화면 문구를 섹션 번호별로 둔다.
  - 01 messages는 히어로 말풍선 7개(hero_messages.json). 첫 문장은 sections.js 01 title과 같다.
  - 17은 공개 문구만 둔다. 내부 평가 수치는 이 저장소에 넣지 않는다.
  - 19의 지난 계약 설명 문장은 발표자 전용이므로 넣지 않는다.
  - 07은 도구 간 우열·기능 부재를 표시하지 않는다.
  - 02·04·06은 같은 지원 기록(demo.js supportLog)을 다시 쓴다. 03 일정 두 줄은 16 일정 카드와 같은 그래픽이다.
  - 20 emphasis는 19 제안 문장(sections.js 19 extras 마지막 줄)에서 강조할 말이다. 20 제목은 화면에서 숨긴다.
  - {{글|r2}}는 R-2 항목과 짝을 이루는 강조 표시다.
  - 이 파일은 JSON 형식을 지킨다(작은따옴표·끝 쉼표·주석 금지).
*/
window.ZIPER_DETAILS = {
  "01": {
    "messages": [
      "문자 안내도 같이 부탁드립니다.",
      "기존 문구만 바꾸면 될까요?",
      "VIP 회원에게만 따로 보내주세요.",
      "두 번 연속 실패하면 한 번 더요.",
      "이번 출시까지 가능할까요?",
      "발송 이력에서도 볼 수 있으면 좋겠어요.",
      "지난번처럼 이번에도 부탁드려요."
    ],
    "note": "말풍선 순서는 아래에서 위로 쌓인다. 좌우는 L·R·L·R·L·R·L, 폭은 400과 640(6번)."
  },
  "02": {
    "quoteLabel": "발주사 · 갱신 회의",
    "logHead": "지원 기록 · 한 계약 기간",
    "logCharge": "추가 청구",
    "total": {
      "count": "9건",
      "hours": "38시간",
      "charge": "0원"
    },
    "note": "제품의 사용 과정을 설명하기 위해 구성한 예시입니다."
  },
  "03": {
    "overlap": "겹치는 기간 · 같은 검수 담당자 1명",
    "axis": "시간 →",
    "rows": [
      {
        "name": "다른 프로젝트",
        "sub": "출시 검수 확정 · 같은 검수 담당자 1명",
        "bar": "출시 검수 · 확정"
      },
      {
        "name": "결제 운영",
        "sub": "추가 요청 접수 · 같은 기간에 검수 희망",
        "bar": "검수 희망 · 추가 요청"
      }
    ]
  },
  "04": {
    "reuseLabel": "02와 같은 기록",
    "reuse": "추가 청구 0원",
    "questions": [
      "이번만 지원하기로 했나?",
      "비용을 협의할 기회를 놓쳤나?"
    ],
    "momentsLabel": "세 시점 · 18 사용성 테스트의 세 과제와 같은 순서",
    "moments": [
      "발주사에 첫 답장을 쓸 때",
      "답변을 받고 견적을 고칠 때",
      "다음 계약을 준비할 때"
    ]
  },
  "05": {
    "stat": "27.3%",
    "statLabel": "과업 변경을 경험한 참여 기업 비율",
    "statScope": "2018년 · 국내 공공 SW 사업 참여 기업 대상 실태조사",
    "link": {
      "label": "출처 보기",
      "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156386721"
    }
  },
  "06": {
    "reuseLabel": "02와 같은 기록",
    "reuse": "추가 청구 0원",
    "question": "이 작업은 왜 비용을 받지 않았을까요?"
  },
  "07": {
    "colTool": "도구",
    "colWork": "수행 업무",
    "rows": [
      {
        "tool": "Scovara",
        "work": "고객 요청과 계약 범위를 대조하고 근거를 보여줍니다. 담당자가 대응을 결정합니다."
      },
      {
        "tool": "Scoro + Claude·ChatGPT",
        "work": "Scoro에서 청구·비청구 시간을 구분합니다. 연결한 AI에서 프로젝트 데이터도 조회할 수 있습니다."
      },
      {
        "tool": "Ziper",
        "work": "PM이 요청 하나를 열어 당시 무상 지원 사유와 실제 작업 시간을 함께 확인합니다."
      }
    ],
    "sources": [
      {
        "label": "출처 · Scovara",
        "url": "https://scovara.app/"
      },
      {
        "label": "출처 · Scoro 시간 기록",
        "url": "https://support.scoro.com/hc/en-us/articles/38888713130253"
      },
      {
        "label": "출처 · Scoro 2025 업데이트",
        "url": "https://www.scoro.com/blog/2025-version-update-year-end-recap/"
      }
    ]
  },
  "08": {
    "steps": [
      {
        "kicker": "요청 접수",
        "value": "처음 기록하는 시간",
        "note": "자료 연결과 사유 입력"
      },
      {
        "kicker": "계약 갱신",
        "value": "다시 찾는 시간",
        "note": "지원 이유 확인과 조건 정리"
      }
    ],
    "pending": "측정 전"
  },
  "09": {
    "conceptLabel": "Brand Concept",
    "concept": "흩어진 요청을 연결하고,\n중요한 조건을 짚어줍니다.",
    "motifLabel": "Visual Motif",
    "motifs": [
      {
        "no": "01",
        "name": "실제 지퍼의 결합 구조"
      },
      {
        "no": "02",
        "name": "지퍼 손잡이와\n아래를 짚는 손끝"
      },
      {
        "no": "03",
        "name": "내부 공간과\n손톱의 조형적 유사성"
      },
      {
        "no": "04",
        "name": "최종 심볼"
      }
    ],
    "identityLabel": "Brand Identity",
    "identity": [
      {
        "keyword": "연결하다",
        "motif": "모티프 · 맞물리는 지퍼",
        "text": "요청과 계약을 연결"
      },
      {
        "keyword": "짚어주다",
        "motif": "모티프 · 손끝",
        "text": "확인할 조건을 강조"
      },
      {
        "keyword": "열다",
        "motif": "모티프 · 열리는 지퍼",
        "text": "다음 계약의 가능성 발견"
      }
    ],
    "example": "{{VIP 회원|r2}}에게는 별도 문자를 보내고,"
  },
  "17": {
    "blocks": [
      {
        "title": "확인 질문",
        "public": "AI가 던진 질문 수와 꼭 물어야 했던 조건의 누락을 함께 점검했습니다."
      },
      {
        "title": "답변 저장됨 / 분석 반영 전",
        "public": "답변을 저장해도 이전 분석이 남을 수 있어, 저장과 분석 반영을 따로 표시합니다."
      },
      {
        "title": "같은 금액, 다른 계산 근거",
        "public": "견적 합계와 함께 계산 근거가 달라졌는지도 검토하도록 설계했습니다."
      }
    ],
    "examples": {
      "checks": [
        "집계 기간",
        "자동 재시도 포함 여부",
        "VIP 명단 제공 여부"
      ],
      "states": [
        {
          "text": "답변 저장됨",
          "tone": "green"
        },
        {
          "text": "분석 반영 전",
          "tone": "orange"
        }
      ],
      "rows": [
        {
          "text": "같은 금액 · 근거 같음",
          "badge": {
            "text": "승인 유지",
            "tone": "neutral"
          }
        },
        {
          "text": "같은 금액 · 근거 바뀜",
          "badge": {
            "text": "재검토",
            "tone": "orange"
          }
        }
      ]
    }
  },
  "18": {
    "tasks": [
      {
        "text": "답장에 필요한 조건을 모두 물었나",
        "measures": [
          "필수 조건 누락 수",
          "작성 시간"
        ]
      },
      {
        "text": "발주사 답변 뒤 이전 견적을 다시 봤나",
        "measures": [
          "빠진 조건 반영 여부",
          "수정 시간"
        ]
      },
      {
        "text": "며칠 뒤 지원 이유와 실제 시간을 찾았나",
        "measures": [
          "정답 여부",
          "최초 기록 시간과 재조회 시간"
        ]
      }
    ]
  },
  "20": {
    "questionLabel": "발주사 · 갱신 회의",
    "proposalLabel": "PM · 갱신 제안 초안",
    "emphasis": [
      "매월 한 번",
      "범위와 비용을 먼저 협의"
    ]
  }
};
