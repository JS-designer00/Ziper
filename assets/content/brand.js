/*
  Ziper 발표 · 브랜드 에셋 설정 (최종 승인본: SVG 인수인계 v2 final · STEP 06-B)
  - 심볼 A3 144×192(손톱 공간 알약형 28×48 · 반경 14 · 중심 72, 150) · 워드마크 C · 히어로 컬러 C 보정안
  - 이 파일만 고치면 히어로 · 02 · 09 · 20의 심볼과 워드마크, 히어로 색이 함께 바뀐다.
  - 고친 뒤 tools/bake_copy.py를 한 번 돌리면 자바스크립트가 없을 때의 화면(정적 HTML)도 같은 값이 된다.
  - symbol.size: 심볼 틀 [폭, 높이] px. 각 섹션이 배율을 곱해 쓴다(02 0.2917 = 42×56 · 09 0.875 · 20 1 · 히어로 마지막 0.76).
  - symbol.center: 화면 중심(960, 540)에 놓일 점이자 지퍼 손잡이의 기준점 [가로, 세로] 비율. A3 중심 (72, 96)
  - symbol.fingertip: 손끝 [가로, 세로] 비율. 09에서 ‘VIP 회원’을 짚는 점. A3 손끝 (72, 192)
  - wordmark.size: 워드마크 C 틀 [폭, 높이] px (124.74×52.66)
  - hero: 히어로에만 쓰는 값. 다른 섹션 배경과 말풍선에는 영향을 주지 않는다.
    - wordmarkBox: 마지막 장면 워드마크 [x, y, 폭, 높이]. 심볼 아래끝 612.96 + 32 = 644.96
    - zipper.joinLeft · joinRight: 손잡이 기준점(심볼 중심)에서 위로 55 · 24(배율 s를 곱함). 심볼 위끝에서 재면 41 · 72
    - zipper.toothRightOpacity: 오른쪽 이빨 [열린 쪽, 결합 근처, 결합 아래] = 1 · 0.95 · 0.9 (마지막 소거는 0)
    - colors: 히어로 배경 · 메시지 · 메시지 글자 · 지퍼 이빨
  - 이 파일은 JSON 형식을 지킨다(작은따옴표 · 끝 쉼표 · 주석 금지).
*/
window.ZIPER_BRAND = {
  "name": "A3 · 워드마크 C · 히어로 컬러 C 보정안 (최종)",
  "symbol": {
    "src": "assets/img/symbol/symbol-a3-blue.svg",
    "size": [144, 192],
    "center": [0.5, 0.5],
    "fingertip": [0.5, 1]
  },
  "wordmark": {
    "src": "assets/img/wordmark/wordmark-c-light.svg",
    "size": [124.74, 52.66]
  },
  "lockup": {
    "horizontal": "assets/img/lockup/lockup-horizontal-on-dark.svg",
    "vertical": "assets/img/lockup/lockup-vertical-on-dark.svg"
  },
  "hero": {
    "wordmarkSrc": "assets/img/wordmark/wordmark-c-light.svg",
    "wordmarkBox": [897.63, 644.96, 124.74, 52.66],
    "zipper": {
      "joinLeft": 55,
      "joinRight": 24,
      "toothRightOpacity": [1, 0.95, 0.9]
    },
    "colors": {
      "background": "#171717",
      "messageLeft": "#F5F5F5",
      "messageLeftText": "#171717",
      "messageRight": "#525252",
      "messageRightText": "#F5F5F5",
      "toothLeft": "#B2B2B2",
      "toothRight": "#707070"
    }
  }
};
