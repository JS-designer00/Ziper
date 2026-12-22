/*
Ziper 발표 · 사이트 공통 설정과 문구
  - 목차 묶음, 11~16 시연 구간 왼쪽 진행 표시(demoNav), 교체할 에셋 경로, 섹션 번호 표시 여부(실제 발표에서는 숨김)를 둔다.
  - 에셋은 디자인 담당 SVG 인수인계 v1 · v2(심볼 A3 · 워드마크 C · 조합)이다. 심볼 · 워드마크는 brand.js가 우선한다.
  - 섹션별 제목·본문·표시·추가 문구는 sections.js(sections.json과 같은 내용)가 담당한다.
  - 이 파일은 JSON 형식을 지킨다(작은따옴표·끝 쉼표·주석 금지). tools/bake_copy.py가 그대로 읽는다.
*/
window.ZIPER_SITE = {
  "brand": "Ziper",
  "skip": "본문으로 건너뛰기",
  "showSectionNumbers": false,
  "nav": [
    {
      "label": "도입",
      "href": "#opening",
      "sections": [
        "01",
        "02",
        "03"
      ]
    },
    {
      "label": "조사",
      "href": "#hypothesis",
      "sections": [
        "04",
        "05",
        "06",
        "07",
        "08"
      ]
    },
    {
      "label": "브랜드",
      "href": "#brand",
      "sections": [
        "09",
        "10"
      ]
    },
    {
      "label": "시연",
      "href": "#demo",
      "sections": [
        "11",
        "12",
        "13",
        "14",
        "15",
        "16"
      ]
    },
    {
      "label": "검증",
      "href": "#checks",
      "sections": [
        "17",
        "18"
      ]
    },
    {
      "label": "갱신",
      "href": "#renewal",
      "sections": [
        "19",
        "20"
      ]
    }
  ],
  "assets": {
    "heroSymbol": "assets/img/symbol/symbol-a3-blue.svg",
    "wordmark": "assets/img/wordmark/wordmark-c-light.svg",
    "heroWordmark": "assets/img/wordmark/wordmark-c-light.svg",
    "lockup": "assets/img/lockup/lockup-vertical-on-dark.svg",
    "pointer": "assets/img/icon/pointer.svg"
  },
  "footer": {
    "top": "처음으로"
  },
  "demoNav": {
    "label": "제품 시연 순서",
    "items": [
      {
        "no": "1",
        "label": "요청 분석",
        "section": "11"
      },
      {
        "no": "2",
        "label": "AI 분석",
        "section": "12"
      },
      {
        "no": "3",
        "label": "대응 결정",
        "section": "13"
      },
      {
        "no": "4",
        "label": "추가 견적",
        "section": "14"
      },
      {
        "no": "5",
        "label": "견적 재검토",
        "section": "15"
      },
      {
        "no": "6",
        "label": "합의와 기록",
        "section": "16"
      }
    ]
  }
};
