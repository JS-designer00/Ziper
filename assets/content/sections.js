/*
Ziper 발표 · 웹 섹션 20개 (통합 제작본 (7) sections.json과 같은 내용)
  - 화면에는 title, body, label, extras만 쓴다. enabled가 false인 섹션은 보이지 않는다.
  - core·merged·optional·scenes는 원고·시연 번호 대조용이며 화면에 출력하지 않는다.
  - 고칠 때는 이 파일의 문구만 바꾸거나, 새 sections.json으로 tools/bake_copy.py --sections 를 실행한다.
  - 이 파일은 JSON 형식을 지킨다(작은따옴표·끝 쉼표·주석 금지).
*/
window.ZIPER_SECTIONS = [
  {
    "section": "01",
    "anchor": "hero",
    "enabled": true,
    "label": "",
    "title": "문자 안내도 같이 부탁드립니다.",
    "body": "Ziper",
    "extras": [],
    "core": [],
    "merged": [],
    "optional": [],
    "scenes": []
  },
  {
    "section": "02",
    "anchor": "opening",
    "enabled": true,
    "label": "제품 소개",
    "title": "무상 지원 38시간. 추가 청구 0원.",
    "body": "“지난번처럼 이번에도 해주실 수 있죠?”",
    "extras": [
      "여러 프로젝트를 맡은 PM에게 AI가 계약과 달라지는 일을 짚어줍니다. 어디까지 맡을지는 PM이 결정합니다."
    ],
    "core": [
      1,
      2
    ],
    "merged": [],
    "optional": [],
    "scenes": []
  },
  {
    "section": "03",
    "anchor": "collision",
    "enabled": true,
    "label": "프로젝트 배경",
    "title": "출시는 두 건, 검수 담당자는 한 명",
    "body": "먼저 잡아 둔 검수 일정에 다른 발주사의 추가 요청이 겹쳤습니다.",
    "extras": [],
    "core": [
      3,
      4,
      5
    ],
    "merged": [],
    "optional": [],
    "scenes": [
      "S02"
    ]
  },
  {
    "section": "04",
    "anchor": "hypothesis",
    "enabled": true,
    "label": "문제 정의",
    "title": "견적에서 빠진 일은 모두 놓친 청구일까요?",
    "body": "처음에는 계약 이후 늘어난 일을 찾으면 추가 비용을 협의할 수 있다고 봤습니다.",
    "extras": [],
    "core": [
      6
    ],
    "merged": [
      7
    ],
    "optional": [],
    "scenes": []
  },
  {
    "section": "05",
    "anchor": "research",
    "enabled": true,
    "label": "데스크 리서치",
    "title": "계약 뒤에도 과업은 바뀝니다.",
    "body": "2018년 국내 공공 SW 사업 실태조사에서 참여 기업의 27.3%가 과업 변경을 경험했습니다.",
    "extras": [
      "과학기술정보통신부 2020. 4. 22. 보도자료 인용 · 2018년 공공 SW 사업 실태조사"
    ],
    "core": [
      9
    ],
    "merged": [
      8
    ],
    "optional": [],
    "scenes": []
  },
  {
    "section": "06",
    "anchor": "insight",
    "enabled": true,
    "label": "사용자 리서치",
    "title": "이번만 지원한 일은 어떻게 구분할까요?",
    "body": "0원만으로는 당시 지원한 이유를 알 수 없습니다.",
    "extras": [],
    "core": [
      14
    ],
    "merged": [],
    "optional": [],
    "scenes": []
  },
  {
    "section": "07",
    "anchor": "position",
    "enabled": true,
    "label": "경쟁 서비스 분석",
    "title": "“지난번에 이 작업은 왜 견적에서 뺐죠?”",
    "body": "PM이 지난 요청을 열고 당시 지원 이유와 실제 작업 시간을 함께 확인하도록 설계했습니다.",
    "extras": [],
    "core": [
      17,
      18
    ],
    "merged": [
      15,
      16
    ],
    "optional": [],
    "scenes": []
  },
  {
    "section": "08",
    "anchor": "business",
    "enabled": true,
    "label": "제품 전략",
    "title": "찾는 시간이 줄어도, 기록하는 시간이 더 늘면 어떨까요?",
    "body": "PM과 사업 책임자가 함께 계약 갱신을 준비하는 팀부터, 기록과 검토에 드는 시간을 비교합니다.",
    "extras": [],
    "core": [
      20
    ],
    "merged": [
      19
    ],
    "optional": [],
    "scenes": []
  },
  {
    "section": "09",
    "anchor": "brand",
    "enabled": true,
    "label": "브랜딩",
    "title": "Ziper, 짚어",
    "body": "AI가 짚어주고, 사람이 결정합니다.",
    "extras": [],
    "core": [
      21,
      22
    ],
    "merged": [],
    "optional": [
      23
    ],
    "scenes": []
  },
  {
    "section": "10",
    "anchor": "system",
    "enabled": false,
    "label": "디자인 시스템",
    "title": "같은 요청이 화면에서 어떻게 달라질까요?",
    "body": "VIP 문자 요청 한 건에서 근거와 확인 질문, PM의 결정을 비교해 보세요.",
    "extras": [],
    "core": [],
    "merged": [],
    "optional": [],
    "scenes": []
  },
  {
    "section": "11",
    "anchor": "demo",
    "enabled": true,
    "label": "핵심 기능",
    "title": "하나의 요청을 작업별로 나눕니다.",
    "body": "발주사가 보낸 메일 한 통에는 문구 수정, VIP 문자, 연속 실패 알림이라는 세 가지 작업이 담겨 있었습니다.",
    "extras": [],
    "core": [
      25
    ],
    "merged": [
      24
    ],
    "optional": [],
    "scenes": [
      "S01",
      "S02"
    ]
  },
  {
    "section": "12",
    "anchor": "clarify",
    "enabled": true,
    "label": "핵심 기능",
    "title": "AI가 요청에서 확인해야 할 조건을 짚어줍니다.",
    "body": "발주사의 요청을 계약서와 명세서에 대조하고, 문서만으로 판단하기 어려운 부분은 확인 질문으로 제안합니다.",
    "extras": [],
    "core": [
      26,
      27
    ],
    "merged": [],
    "optional": [],
    "scenes": [
      "S03",
      "S04"
    ]
  },
  {
    "section": "13",
    "anchor": "reply",
    "enabled": true,
    "label": "핵심 기능",
    "title": "발주사의 답변을 바탕으로 PM이 대응을 결정합니다.",
    "body": "PM은 세 가지 확인 항목을 두 문장으로 정리해 견적 없이 먼저 발주사에 묻습니다.",
    "extras": [],
    "core": [
      28,
      29
    ],
    "merged": [],
    "optional": [],
    "scenes": [
      "S05",
      "S06"
    ]
  },
  {
    "section": "14",
    "anchor": "estimate",
    "enabled": true,
    "label": "핵심 기능",
    "title": "추가로 필요한 작업만 견적에 반영합니다.",
    "body": "Ziper는 연속 실패 알림 기능의 개발과 검수에 필요한 시간을 17시간으로 추산합니다.",
    "extras": [],
    "core": [
      30
    ],
    "merged": [],
    "optional": [],
    "scenes": [
      "S07"
    ]
  },
  {
    "section": "15",
    "anchor": "revision",
    "enabled": true,
    "label": "핵심 기능",
    "title": "조건이 달라지면 견적을 다시 검토합니다.",
    "body": "예상 시간은 그대로지만 발주사와 확인한 조건이 견적에서 한 줄 빠져 있었습니다.",
    "extras": [],
    "core": [
      31,
      32
    ],
    "merged": [],
    "optional": [],
    "scenes": [
      "S08",
      "S09"
    ]
  },
  {
    "section": "16",
    "anchor": "agreement",
    "enabled": true,
    "label": "핵심 기능",
    "title": "합의한 내용과 실제 투입 시간을 함께 남깁니다.",
    "body": "다른 프로젝트의 검수 일정은 그대로 지키고, 이번에 무상으로 지원한 문자 발송 2시간도 기록합니다.",
    "extras": [],
    "core": [
      33,
      34,
      36
    ],
    "merged": [],
    "optional": [
      35
    ],
    "scenes": [
      "S10",
      "S11",
      "S12"
    ]
  },
  {
    "section": "17",
    "anchor": "checks",
    "enabled": true,
    "label": "트러블 슈팅",
    "title": "AI가 놓친 조건과 PM이 다시 볼 견적을 점검했습니다.",
    "body": "",
    "extras": [],
    "core": [
      37,
      38
    ],
    "merged": [
      39
    ],
    "optional": [],
    "scenes": []
  },
  {
    "section": "18",
    "anchor": "test-plan",
    "enabled": true,
    "label": "사용성 테스트 계획",
    "title": "PM이 빠뜨리지 않고, 더 빨리 찾을 수 있을까요?",
    "body": "같은 난이도의 요청을 기존 도구와 Ziper로 처리해 봅니다.",
    "extras": [],
    "core": [
      40
    ],
    "merged": [],
    "optional": [],
    "scenes": []
  },
  {
    "section": "19",
    "anchor": "renewal",
    "enabled": true,
    "label": "서비스 확장 가능성",
    "title": "38시간 중 18시간은 같은 일이었습니다.",
    "body": "PM · “지난번 요청하신 정산 자료가 매월 필요하신가요?”",
    "extras": [
      "발주사 · “네. 매월 결산할 때 같은 양식으로 필요합니다.”",
      "갱신 제안 초안",
      "정산 자료는 매월 한 번 제공합니다. 추가 추출은 범위와 비용을 먼저 협의합니다."
    ],
    "core": [
      41,
      45
    ],
    "merged": [
      42
    ],
    "optional": [
      43,
      44
    ],
    "scenes": [
      "S12",
      "S13",
      "S14",
      "S15"
    ]
  },
  {
    "section": "20",
    "anchor": "closing",
    "enabled": true,
    "label": "",
    "title": "Ziper, 짚어",
    "body": "AI가 짚어주고, 사람이 결정합니다.",
    "extras": [],
    "core": [
      46
    ],
    "merged": [],
    "optional": [],
    "scenes": []
  }
];
