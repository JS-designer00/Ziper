/*
Ziper 발표 · 시연 데이터와 제품 화면 문구 (통합 제작본 (7) + 디자인 담당 최신 Figma 11~16·19)
  - 모두 가상 사례다(synthetic). 실제 고객·인물·금액이 아니다.
  - supportLog는 무상 지원 기록 9행이다. 02·16·19가 같은 행을 쓴다. 합계(38·36·18시간)는 core.js가 계산해 화면 문구와 대조한다.
  - request.quoteAmount는 미산정(null)이다. 금액 숫자와 0원 견적은 표시하지 않는다.
  - scenes는 시연 S01~S15 원문(copy) 대조용이다. 화면 문구는 ui에 있다.
  - states는 11~14의 8단계(s03~s07b)와 화면 위치다. 스크롤 위치로만 바뀌며 멈추거나 기다리지 않는다.
  - {hours}는 request.estimatedHoursR3으로 바뀐다. {{글|r2}}는 R-2 항목과 짝을 이루는 강조다. 줄바꿈은 \n.
  - badge의 tone: neutral · green · orange · blue.
  - 이 파일은 JSON 형식을 지킨다(작은따옴표·끝 쉼표·주석 금지).
*/
window.ZIPER_DEMO = {
  "synthetic": true,
  "request": {
    "id": "CR-042",
    "estimatedHoursR3": 17,
    "quoteAmount": null
  },
  "supportLog": [
    {
      "id": 1,
      "work": "연동 설정 안내",
      "hours": 1.5,
      "reason": "첫 연동 지원",
      "additionalCharge": 0
    },
    {
      "id": 2,
      "work": "긴급 오류 원인 분석",
      "hours": 2.5,
      "reason": "초기 원인만 확인",
      "additionalCharge": 0
    },
    {
      "id": 3,
      "work": "정산 자료 추출 1차",
      "hours": 6.0,
      "reason": "정해진 양식 한 번",
      "additionalCharge": 0
    },
    {
      "id": 4,
      "work": "환불 메일 문구 교체",
      "hours": 2.0,
      "reason": "추가 문구 한 종류",
      "additionalCharge": 0
    },
    {
      "id": 5,
      "work": "결제 재시도 기준 검토",
      "hours": 3.0,
      "reason": "운영팀 설명 자료만",
      "additionalCharge": 0
    },
    {
      "id": 6,
      "work": "정산 자료 추출 2차",
      "hours": 6.0,
      "reason": "같은 양식 재요청",
      "additionalCharge": 0
    },
    {
      "id": 7,
      "work": "쿠폰 오류 재현 지원",
      "hours": 9.0,
      "reason": "외부 연동 조건 재현까지",
      "additionalCharge": 0
    },
    {
      "id": 8,
      "work": "정산 자료 추출 3차",
      "hours": 6.0,
      "reason": "세 번째 동일 양식 요청",
      "additionalCharge": 0
    },
    {
      "id": 9,
      "work": "CR-042 R-2 VIP 문자",
      "hours": 2.0,
      "reason": "발주사 명단 제공, 문구 한 종류",
      "additionalCharge": 0
    }
  ],
  "scenes": {
    "S01": {
      "script": [
        "24"
      ],
      "title": "검수 담당자는 한 명입니다",
      "copy": "다른 프로젝트 · 출시 검수 확정 / 결제 운영 · 이번 출시 반영 요청"
    },
    "S02": {
      "script": [
        "25"
      ],
      "title": "한 통에 세 가지 일이 들어 있습니다",
      "copy": "결제 실패 안내 문구를 변경하고 싶습니다. VIP 회원에게는 별도 문자를 보내고, 두 번 연속 결제에 실패하면 추가 안내도 부탁드립니다. VIP 구분 기준과 발송 시점, 최종 문구는 운영팀에서 검토 중입니다."
    },
    "S03": {
      "script": [
        "26"
      ],
      "title": "VIP 문자도 기존 계약에 있나요?",
      "copy": "기능명세서 v1.0 · 14쪽 / 전체 회원 공통 안내 문구 1종"
    },
    "S04": {
      "script": [
        "27"
      ],
      "title": "두 번은 언제부터 셀까요?",
      "copy": "집계 기간을 확인할 수 없습니다. 자동 재시도를 포함하는지도 정해지지 않았습니다."
    },
    "S05": {
      "script": [
        "28"
      ],
      "title": "견적 없이 먼저 묻습니다",
      "copy": "실패 횟수는 한 결제 주기 안에서만 세고 자동 재시도는 제외할까요? VIP 대상 명단은 운영팀에서 주실 수 있을까요?"
    },
    "S06": {
      "script": [
        "29"
      ],
      "title": "명단은 발주사가 제공합니다",
      "copy": "명단은 저희가 드릴게요. 한 결제 주기 안에서만 세고 자동 재시도는 제외해 주세요."
    },
    "S07": {
      "script": [
        "30"
      ],
      "title": "견적에 남은 한 줄",
      "copy": "R-3 · 연속 실패 알림 / 예상 작업 17시간 / 가정 · 기존 발송 이력 화면 사용"
    },
    "S08": {
      "script": [
        "31"
      ],
      "title": "답변 저장과 분석 반영은 따로 확인합니다",
      "copy": "별도 화면은 필요 없습니다. 기존 발송 이력에서 확인할 수 있으면 됩니다."
    },
    "S09": {
      "script": [
        "32"
      ],
      "title": "예상 시간은 그대로인데, 한 줄이 빠졌습니다",
      "copy": "산정 v3 · 기존 이력 사용 확인 / 견적 v2 · 이전 산정 참조"
    },
    "S10": {
      "script": [
        "33"
      ],
      "title": "이번 출시와 다음 검수를 나눠 답합니다",
      "copy": "안내 문구는 이번 출시에 수정하겠습니다. VIP 문자는 명단과 최종 문구를 받아 발송 시점을 정한 뒤 이번에 한 종류만 무상으로 보내겠습니다. 연속 실패 알림은 첨부한 견적대로 다음 검수에 반영해도 될까요?"
    },
    "S11": {
      "script": [
        "34",
        "35"
      ],
      "title": "두 프로젝트의 검수가 겹치지 않게 됐습니다",
      "copy": "이번 출시 · 문구와 VIP 문자 / 다음 검수 · 연속 실패 알림"
    },
    "S12": {
      "script": [
        "36",
        "41"
      ],
      "title": "이번만 지원한 두 시간이 더해졌습니다",
      "copy": "CR-042 R-2 / 명단 제공 · 문자 1종 / 작업 기록 2시간"
    },
    "S13": {
      "script": [
        "41",
        "42"
      ],
      "title": "38시간 중 18시간은 같은 양식이었습니다",
      "copy": "정산 자료 추출 1차·2차·3차 / 각 6시간 / 그 외 20시간"
    },
    "S14": {
      "script": [
        "43",
        "44"
      ],
      "title": "한편, VIP 명단을 매번 보내야 할까요?",
      "copy": "OPP-12 · 등급별 안내 후보 / 관련 요청 CR-042 R-2"
    },
    "S15": {
      "script": [
        "45",
        "46"
      ],
      "title": "다시 정산 자료로 돌아옵니다",
      "copy": "지난번 요청하신 정산 자료가 매월 필요하신가요? / 네. 매월 결산할 때 같은 양식으로 필요합니다. / 갱신 제안 초안 / 정산 자료는 매월 한 번 제공합니다. 추가 추출은 범위와 비용을 먼저 협의합니다."
    }
  },
  "states": [
    {
      "id": "s03",
      "section": "12",
      "scene": "S03",
      "where": "12-1 R-2 근거 확인 카드"
    },
    {
      "id": "s04",
      "section": "12",
      "scene": "S04",
      "where": "12-2 R-3 집계 기준 카드"
    },
    {
      "id": "s05a",
      "section": "13",
      "scene": "S05",
      "where": "13-1 확인 메일 · 두 질문"
    },
    {
      "id": "s05b",
      "section": "13",
      "scene": "S05",
      "where": "13-1 직접 보냄 · 답변 대기"
    },
    {
      "id": "s06a",
      "section": "13",
      "scene": "S06",
      "where": "13-2 발주사 답변 · 답변 저장됨"
    },
    {
      "id": "s06b",
      "section": "13",
      "scene": "S06",
      "where": "13-3 PM 결정 · 확정 전 포인터"
    },
    {
      "id": "s07a",
      "section": "14",
      "scene": "S07",
      "where": "14 요청 목록 · PM 결정 3건"
    },
    {
      "id": "s07b",
      "section": "14",
      "scene": "S07",
      "where": "14 R-3 상세 연결선 · 산정 v2"
    }
  ],
  "ui": {
    "common": {
      "project": "CR-042 · 결제 운영 프로젝트",
      "items": [
        {
          "key": "r1",
          "no": "R-1",
          "title": "문구 수정"
        },
        {
          "key": "r2",
          "no": "R-2",
          "title": "VIP 문자"
        },
        {
          "key": "r3",
          "no": "R-3",
          "title": "연속 실패 알림"
        }
      ],
      "pm": "PM",
      "ai": "AI",
      "to": "발주사 운영 담당",
      "toLabel": "받는 사람",
      "attachLabel": "첨부"
    },
    "s10": {
      "tabs": [
        "요청 항목",
        "AI 근거",
        "PM 결정",
        "회신"
      ],
      "question": "PM · 발주사에 보낸 확인 질문",
      "questionText": "VIP 대상 명단은 운영팀에서 주실 수 있을까요?"
    },
    "s11": {
      "overview": {
        "alt": "Ziper 요청 분석 화면. 수신함에서 결제 운영 프로젝트의 CR-042 ‘결제 실패 안내 메시지 변경 요청’을 선택했고, AI가 메일에서 요청 항목 세 개를 나눴습니다.",
        "top": {
          "brand": "Ziper",
          "path": [
            "요청 분석",
            "결제 운영 프로젝트",
            "CR-042"
          ],
          "run": "AI 실행 현황",
          "create": "만들기",
          "account": "PM"
        },
        "menu": [
          {
            "label": "업무 현황",
            "count": ""
          },
          {
            "label": "프로젝트",
            "count": ""
          },
          {
            "label": "요청 분석",
            "count": "4"
          },
          {
            "label": "제안 기회",
            "count": ""
          },
          {
            "label": "제안·합의",
            "count": ""
          },
          {
            "label": "청구",
            "count": ""
          }
        ],
        "menuActive": 2,
        "menuBottom": [
          "도움말",
          "설정"
        ],
        "inbox": {
          "title": "수신함",
          "scope": "전체 프로젝트",
          "search": "제목이나 번호로 찾기",
          "tabs": [
            "전체 12",
            "내 확인 필요 4",
            "응답 대기 3"
          ],
          "selected": 1,
          "items": [
            {
              "title": "정기결제 해지 사유 선택지 추가",
              "meta": "결제 운영 프로젝트 · CR-043",
              "badge": {
                "text": "분석 중",
                "tone": "blue"
              },
              "info": "항목 집계 중 · 오늘"
            },
            {
              "title": "결제 실패 안내 메시지 변경 요청",
              "meta": "결제 운영 프로젝트 · CR-042",
              "badge": {
                "text": "내 확인 필요",
                "tone": "orange"
              },
              "info": "항목 3개 · 오늘 10:05"
            },
            {
              "title": "월 정산 리포트 열 추가 요청",
              "meta": "결제 운영 프로젝트 · CR-041",
              "badge": {
                "text": "응답 대기",
                "tone": "neutral"
              },
              "info": "항목 2개 · 어제"
            },
            {
              "title": "관리자 권한 그룹 분리 문의",
              "meta": "다른 프로젝트 · CR-040",
              "badge": {
                "text": "내 확인 필요",
                "tone": "orange"
              },
              "info": "직접 등록 · 어제"
            },
            {
              "title": "쿠폰 중복 적용 오류 확인 요청",
              "meta": "결제 운영 프로젝트 · CR-039",
              "badge": {
                "text": "내 확인 필요",
                "tone": "orange"
              },
              "info": "항목 2개 · 2일 전"
            },
            {
              "title": "결제 수단 변경 화면 문구 수정",
              "meta": "다른 프로젝트 · CR-038",
              "badge": {
                "text": "응답 대기",
                "tone": "neutral"
              },
              "info": "항목 미집계 · 3일 전"
            }
          ]
        },
        "detail": {
          "title": "결제 실패 안내 메시지 변경 요청",
          "meta": "CR-042 · 결제 운영 프로젝트 · 발주사 운영 담당",
          "assistant": "AI 어시스턴트",
          "mailHead": "발주사 요청 메일 · 재구성",
          "mailTime": "오늘 10:05 수신",
          "mailOpen": "원문 펼치기",
          "aiSplit": "메일에서 나눔 · 요청 항목 3 · 판단 필요 2",
          "itemsHead": "요청 항목",
          "itemsCount": "3",
          "itemsNeed": "판단 필요 2",
          "cols": [
            "번호",
            "항목",
            "상태"
          ],
          "pmLabel": "PM 판단",
          "pmState": "판단 전",
          "pmButton": "판단하기",
          "selLabel": "선택한 항목",
          "sel": "R-2 VIP 문자",
          "process": "처리"
        }
      },
      "status": {
        "label": "업무 현황",
        "rows": [
          {
            "project": "다른 프로젝트",
            "text": "출시 검수",
            "badge": {
              "text": "확정",
              "tone": "green"
            }
          },
          {
            "project": "결제 운영 · CR-042",
            "text": "이번 출시 반영 요청",
            "badge": {
              "text": "새 요청",
              "tone": "blue"
            }
          }
        ],
        "note": "두 일정의 검수 담당자는 한 명입니다."
      },
      "mail": {
        "title": "발주사 요청 메일 · 재구성",
        "meta": "CR-042 · 결제 운영 프로젝트 · 수행사 PM 수신",
        "lines": [
          {
            "item": "r1",
            "text": "결제 실패 안내 문구를 변경하고 싶습니다."
          },
          {
            "item": "r2",
            "text": "{{VIP 회원|r2}}에게는 별도 문자를 보내고,"
          },
          {
            "item": "r3",
            "text": "{{두 번 연속|r3}} 결제에 실패하면 추가 안내도 부탁드립니다."
          },
          {
            "item": "",
            "text": "VIP 구분 기준과 발송 시점, 최종 문구는 운영팀에서 검토 중입니다."
          }
        ]
      },
      "list": {
        "title": "요청 목록",
        "meta": "3 · 판단 필요 2 · AI가 메일에서 나눔",
        "badges": [
          {
            "text": "검토함",
            "tone": "neutral"
          },
          {
            "text": "판단 필요",
            "tone": "orange"
          },
          {
            "text": "판단 필요",
            "tone": "orange"
          }
        ]
      }
    },
    "s12": {
      "ask": {
        "label": "요청 2. 계약 근거 확인",
        "title": "VIP 문자도 기존 계약에 있나요?",
        "badge": {
          "text": "판단 필요",
          "tone": "orange"
        },
        "question": "VIP 문자도 기존 계약에 있나요?",
        "aiTag": "계약 근거 · 문서에서 확인되지 않음",
        "answer": "VIP 별도 발송 조건은 해당 문서에서 확인되지 않습니다.",
        "sourceHead": "출처 · PM 조회",
        "sourceClose": "출처 접기",
        "sourceOpen": "출처 열기",
        "sourceDoc": "기능명세서 v1.0 · 14쪽",
        "sourceQuote": "전체 회원 공통 안내 문구 1종",
        "sourceBadge": {
          "text": "문서에 있음",
          "tone": "green"
        },
        "suggestHead": "AI 제안 질문 · 발주사에 확인해야 할 내용",
        "suggestBy": "PM이 선택",
        "suggestions": [
          "VIP 대상 명단을 운영팀에서 제공할 수 있는지"
        ],
        "next": "다음 · R-3 집계 기준"
      },
      "unknown": {
        "label": "요청 3. 집계 기준 확인",
        "title": "두 번은 언제부터 셀까요?",
        "badge": {
          "text": "판단 필요",
          "tone": "orange"
        },
        "exampleLabel": "예시 · 회원이 한 번 결제한 경우",
        "events": [
          "직접 결제 1회 · 실패",
          "자동 재시도 1회 · 실패"
        ],
        "result": "두 번으로 셀 수 있음",
        "aiTag": "확인할 수 없음",
        "answer": "집계 기간을 확인할 수 없습니다. 자동 재시도를 포함하는지도 정해지지 않았습니다.",
        "suggestHead": "AI 제안 질문 · 발주사에 확인해야 할 내용",
        "suggestBy": "PM이 선택",
        "suggestions": [
          "실패 횟수를 세는 기간",
          "자동 재시도를 실패 횟수에 포함할지"
        ],
        "foot": "고른 항목은 PM이 질문으로 다듬습니다",
        "button": "확인 메일 쓰기"
      }
    },
    "s13": {
      "compose": {
        "label": "1 · PM 발송",
        "title": "발주사에 확인 질문을 보냅니다.",
        "head": "PM이 보내는 확인 메일",
        "badge": {
          "text": "견적서 첨부 없음",
          "tone": "neutral"
        },
        "attach": "없음",
        "body": [
          {
            "item": "r3",
            "text": "실패 횟수는 한 결제 주기 안에서만 세고\n자동 재시도는 제외할까요?"
          },
          {
            "item": "r2",
            "text": "VIP 대상 명단은 운영팀에서 주실 수 있을까요?"
          }
        ],
        "sentBy": "PM이 질문과 수신자, 첨부 없음을 확인한 뒤 직접 보냄",
        "status": {
          "text": "답변 대기",
          "tone": "neutral"
        }
      },
      "reply": {
        "label": "2 · 발주사 답변",
        "title": "명단은 발주사가 제공합니다",
        "head": "발주사 답변 · 재구성",
        "badge": {
          "text": "답변 저장됨",
          "tone": "green"
        },
        "from": "발주사 운영 담당",
        "text": "명단은 저희가 드릴게요. 한 결제 주기 안에서만 세고\n자동 재시도는 제외해 주세요.",
        "factsTitle": "답변으로 정해진 조건",
        "facts": [
          {
            "item": "r2",
            "text": "VIP 대상 명단 · 발주사가 제공",
            "sub": "VIP 선정 기준, 발송 시점, 최종 문구는 아직 정해지지 않았습니다."
          },
          {
            "item": "r3",
            "text": "한 결제 주기 안의 직접 결제 실패만 셈 · 자동 재시도 제외",
            "sub": ""
          }
        ]
      },
      "decide": {
        "label": "3 · PM 결정",
        "title": "VIP 문자는 이번만 지원합니다",
        "head": "PM 결정",
        "meta": "답변을 받은 뒤 · 이유와 함께 기록",
        "r2Badge": {
          "text": "이번만 무상 지원 · 선택",
          "tone": "green"
        },
        "reasonLabel": "이유",
        "r2Reason": "발주사가 명단을 주면 기존 방식으로 문자 한 종류를 보낼 수 있어 이번만 무상 지원합니다.",
        "by": "PM이 선택하고 이유를 적음 · 확정 전",
        "confirm": "확정",
        "r3Badge": {
          "text": "추가 비용 협의",
          "tone": "blue"
        },
        "r3Reason": "별도 개발과 검수가 필요해 산정으로 넘깁니다."
      }
    },
    "s14": {
      "list": {
        "title": "요청 목록",
        "meta": "3 · PM 결정 완료 · 견적 포함 1",
        "decisionLabel": "PM 결정",
        "badges": [
          {
            "text": "기존 범위",
            "tone": "neutral"
          },
          {
            "text": "이번만 지원",
            "tone": "green"
          },
          {
            "text": "추가 비용 협의",
            "tone": "blue"
          }
        ],
        "reasons": [
          "기존 계약에 포함",
          "발주사 명단 제공으로 이번만 무상 지원",
          "별도 개발과 검수 필요"
        ]
      },
      "quote": {
        "version": "산정 v2",
        "badge": {
          "text": "단가 등록 전",
          "tone": "neutral"
        },
        "work": "연속 실패 알림 개발·검수",
        "estLabel": "예상",
        "hours": "{hours}시간",
        "note": "예상 시간입니다 · 무상 지원 9건 38시간과 합산하지 않습니다",
        "condLabel": "조건",
        "cond": "한 결제 주기 내 직접 결제 2회 연속 실패 시 문자 발송 · 자동 재시도 제외",
        "assumeLabel": "산정 가정",
        "assume": "기존 발송 이력 화면 사용",
        "assumeBadge": {
          "text": "발주사 확인 전",
          "tone": "orange"
        },
        "amountLabel": "금액",
        "amount": "미산정",
        "amountBadge": {
          "text": "단가 없음",
          "tone": "orange"
        },
        "amountNext": "단가 등록 후 견적 v2",
        "register": "단가 등록"
      }
    },
    "s15": {
      "band": {
        "head": "발주사 추가 회신 · 재구성",
        "from": "발주사 운영 담당",
        "text": "별도 화면은 필요 없습니다. 기존 발송 이력에서 확인할 수 있으면 됩니다.",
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
        "quoteState": "견적 v2 · 발주사 전달 전",
        "reanalyze": "다시 분석"
      },
      "before": {
        "tag": {
          "text": "변경 전",
          "tone": "neutral"
        },
        "head": "산정 v2 · 견적 v2",
        "assumeLabel": "산정 가정",
        "assumeBadge": {
          "text": "가정 · 발주사 확인 전",
          "tone": "orange"
        },
        "includeLabel": "견적 v2 · 포함 조건",
        "status": "산정 v2를 참조한 견적 · 발주사 전달 전"
      },
      "after": {
        "tag": {
          "text": "변경 후",
          "tone": "blue"
        },
        "head": "산정 v3 · 견적 v2 PM 수정",
        "hoursBadge": {
          "text": "변경 없음",
          "tone": "neutral"
        },
        "confirmLabel": "확정 조건",
        "confirmBadge": {
          "text": "확정 · 발주사 회신과 팀 확인",
          "tone": "green"
        },
        "includeLabel": "견적 v2 · 포함 조건 · PM 수정",
        "addedTag": "PM 추가",
        "added": "발송 결과는 기존 발송 이력 화면에서 확인합니다.",
        "note": "PM이 산정 v3과 견적 문장을 대조해 직접 추가 · 금액 표시 생략",
        "button": "승인 요청"
      },
      "work": "R-3 · 연속 실패 알림 개발·검수",
      "estLabel": "예상",
      "hours": "{hours}시간",
      "assume": "기존 발송 이력 화면 사용",
      "includes": [
        "한 결제 주기 내 직접 결제 2회 연속 실패 시 문자 발송",
        "자동 재시도는 실패 횟수에서 제외"
      ]
    },
    "s16": {
      "reply": {
        "head": "PM이 보내는 회신",
        "badge": {
          "text": "승인된 견적 첨부",
          "tone": "blue"
        },
        "attachBadge": {
          "text": "견적 v2 · 승인됨",
          "tone": "neutral"
        },
        "text": "안내 문구는 이번 출시에 수정하겠습니다. VIP 문자는 명단과 최종 문구를 받아 발송 시점을 정한 뒤 이번에 한 종류만 무상으로 보내겠습니다. 연속 실패 알림은 첨부한 견적대로 다음 검수에 반영해도 될까요?",
        "by": "PM이 견적과 첨부를 확인한 뒤 직접 보냄"
      },
      "schedule": {
        "meta": "업무 현황 · 검수 일정",
        "head": "두 프로젝트의 검수가 겹치지 않습니다",
        "cols": [
          "이번 출시",
          "다음 검수"
        ],
        "rows": [
          {
            "name": "다른 프로젝트",
            "badge": {
              "text": "예정대로",
              "tone": "green"
            },
            "bars": [
              "출시 검수"
            ]
          },
          {
            "name": "결제 운영",
            "badge": {
              "text": "합의",
              "tone": "blue"
            },
            "bars": [
              "R-1 · R-2",
              "R-3"
            ]
          }
        ],
        "axis": "시간 →",
        "legend": [
          {
            "text": "R-1 문구 수정 · R-2 VIP 문자",
            "when": "이번 출시"
          },
          {
            "text": "R-3 연속 실패 알림",
            "when": "다음 검수"
          }
        ]
      },
      "table": {
        "heads": [
          "요청",
          "합의",
          "이행",
          "청구"
        ],
        "rows": [
          [
            {
              "text": "기존 계약 범위로 진행",
              "badge": {
                "text": "기존 범위",
                "tone": "neutral"
              }
            },
            {
              "text": "이번 출시에 반영"
            },
            {
              "text": "추가 청구 없음",
              "badge": {
                "text": "기존 계약",
                "tone": "neutral"
              }
            }
          ],
          [
            {
              "text": "명단 수령 전 회신 · 이번만 무상 지원",
              "badge": {
                "text": "이번만 지원",
                "tone": "green"
              }
            },
            {
              "text": "명단 수령 후 문자 1종 발송 · 실제 2시간"
            },
            {
              "text": "청구하지 않음 · 무상 지원 기록에 남김",
              "badge": {
                "text": "기록 2시간",
                "tone": "green"
              }
            }
          ],
          [
            {
              "text": "다음 검수 · 별도 견적 승인",
              "badge": {
                "text": "별도 견적",
                "tone": "blue"
              }
            },
            {
              "text": "다음 검수를 마친 뒤 반영"
            },
            {
              "text": "R-3만 청구",
              "badge": {
                "text": "외부 청구 완료 · 입금 대기",
                "tone": "orange"
              }
            }
          ]
        ],
        "note": "검수 후 연속 실패 알림의 청구 상태를 확인하고, VIP 문자에 사용한 두 시간은 무상 지원 기록에 남겼습니다."
      },
      "log": {
        "head": "무상 지원 기록",
        "meta": "이번 계약 기간",
        "addedBadge": {
          "text": "이번 추가",
          "tone": "green"
        }
      },
      "sum": {
        "before": "8건 36시간",
        "add": "+ 이번 문자 2시간",
        "after": "= 9건 38시간",
        "note": "R-3 연속 실패 알림의 예상 17시간은\n별도 견적이라 합산하지 않습니다."
      }
    },
    "s19": {
      "summary": {
        "kicker": "지난 계약 · 무상 지원 9건 38시간 가운데",
        "value": "18시간",
        "line": "정산 자료 추출 3건 · 건당 6시간",
        "note": "같은 양식의 자료를 세 번 추출한 반복 투입 시간입니다."
      },
      "log": {
        "head": "무상 지원 기록",
        "meta": "지난 계약 기간",
        "highlight": [
          3,
          6,
          8
        ],
        "totals": [
          "정산 자료 추출 3건 · 18시간",
          "그 외 6건 · 20시간",
          "합계 9건 · 38시간"
        ]
      },
      "graph": {
        "head": "지난 계약 · 무상 지원 9건 · 38시간",
        "alt": "무상 지원 9건 38시간을 작업 순서대로 쌓은 막대. 정산 자료 추출 1·2·3차가 각 6시간으로 18시간, 그 외 6건이 20시간입니다."
      },
      "dialog": {
        "next": "발주사의 필요를 확인한 뒤 PM이 조건을 제안합니다"
      },
      "doc": {
        "badge": {
          "text": "초안 · 발주사 전달 전",
          "tone": "neutral"
        },
        "meta": "결제 운영 프로젝트 · 다음 계약",
        "recordLabel": "지난 계약 기간 · 무상 지원 9건",
        "record": "무상 지원 38시간. 추가 청구 0원.",
        "condLabel": "제안 조건",
        "condTag": "PM 작성",
        "evidenceLabel": "근거",
        "evidenceRows": [
          "3",
          "6",
          "8"
        ],
        "evidence": "정산 자료 추출 1·2·3차 · 건당 6시간 · 18시간",
        "evidenceLink": "작업 기록",
        "by": "PM이 반복 지원 기록을 바탕으로 작성 · 발주사와 협의 전"
      }
    }
  }
};
