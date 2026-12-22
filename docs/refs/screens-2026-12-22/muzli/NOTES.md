# m2 홈 — Muzli 레퍼런스 기반 리스타일

- 대상: `mockups/m2-home.html` → `muzli/m2-home.html`, `muzli/m2-home.png` (390×844, deviceScaleFactor 2)
- 비교: 원본 `mockups/m2-home.png`, `unslop/m2-home.html`
- 사용한 Muzli 도구 (2026-12-22): `get_references`, `search_designs`(kind: ui), `find_by_color`(`#2f6b2a`). muzli.space에는 게시하지 않음.

## 레퍼런스

레퍼런스 이미지는 미리보기로만 확인했고, 시안과 저장소에 넣지 않았다. 다섯 건 모두 Muzli 응답에 디자이너 이름이 없었다(`designer: null`).

| # | 제목 | 출처 (Muzli `source`) | 찾은 도구 | 가져온 것 |
|---|---|---|---|---|
| 1 | [Coffee Delivery App \| Mobile UI/UX Design](https://dribbble.com/shots/27631078-Coffee-Delivery-App-Mobile-UI-UX-Design?ref=muzli_46411bf7) | community (Dribbble 링크) | `search_designs` | 흰 홈 화면 안에 곡선 경계의 짙은 초록 면을 한 번만 크게 쓰는 방식 |
| 2 | [Lentil Space. Recipes from Artists’ Homes](https://fontsinuse.com/uses/73283/lentil-space-recipes-from-artists-homes) | fontsinuse | `get_references` | 화면 가장자리에서 잘리는 둥근 접시와 점무늬 테두리, 큰 요리 이름 |
| 3 | [AI Recipe App — Smart Cooking Assistant](https://dribbble.com/uisaeem) | community (Dribbble 프로필 링크) | `search_designs` | AI 기능을 홈에서 가장 눈에 띄는 단독 카드 + 알약형 버튼으로 두는 위계 |
| 4 | [Cooked - Food Recipe Mobile App](https://dribbble.com/shots/27047103-Cooked-Food-Recipe-Mobile-App) | dribbble | `get_references` | 목록을 상자 대신 얇은 선으로 나누고, 추천 줄은 화면 끝에서 잘리게 두는 것 |
| 5 | [Plant Shop Mobile App](https://dribbble.com/shots/16450465-Plant-Shop-Mobile-App) | 응답에 출처 없음 (Dribbble 링크) | `find_by_color` | 하단 탭: 채운 홈 아이콘 + 아래 작은 점, 가운데 초록 원형 버튼 |

## 원본에서 바뀐 것

| 영역 | 원본 | 이 시안 |
|---|---|---|
| 헤더 | 흰 바탕 + 아래 선 | 초록 면 위 흰 글자. 이모지 종 → 선 아이콘 |
| 최근 요리 기록 | 연두 상자, 64px 사진, 15px 이름 | 초록 면에 바로 배치, 이름 34px, 오른쪽에서 잘리는 큰 접시, 별점은 라임 |
| 링크로 레시피 만들기 | 점선 상자 | 초록 면 경계에 걸친 흰 카드, 44px 높이 버튼 |
| 오늘의 추천 | 140×96 사각 사진, 라임 배지 | 124px 원형 접시, 가운데 정렬. 여백까지 이어져 화면 끝에서 잘림 |
| 이번 주 인기 랭킹 | 상자 2개, 이름 앞 작은 숫자 | 상자 없이 선으로 구분, 40px 순위 숫자 |
| 등급 배지 | 추천은 라임, 랭킹은 초록 | 두 곳 모두 동일: S는 초록 바탕 + 라임 글자, 그 외는 연한 초록 |
| 하단 탭 | 이모지, 라임 막대 | 선 아이콘, 선택 탭은 채운 아이콘 + 점 |

**그대로 둔 것:** 섹션과 순서, 모든 문구와 수치, 탭 5개. 렌더링 텍스트를 원본과 비교했다. 차이는 별점과 메모 사이의 `·` 하나로, 줄바꿈으로 대체했다. `IMG`와 이모지 자리는 아이콘으로 바뀌었다.

**색:** 라임은 초록 위에서만 쓴다(별점, 등급 S, + 아이콘). 초록 위 대비: 흰색 6.45, 보조 글자 5.19, 라임 4.60.

## Muzli 제안 중 쓰지 않은 것

`get_references`는 레퍼런스와 함께 디자인 방향 제안도 돌려줬다. 접시의 원형 크롭과 큰 숫자는 받아들였고, 아래는 요청 조건과 맞지 않아 제외했다.

- 라임색 가져오기 블록, 흰 바탕의 라임 숫자: 라임은 초록 위 작은 강조로만 쓰기로 함
- 92px "요리기록" 문구, 랭킹 3~5위 추가: 원본에 없는 내용
- 추천을 겹친 카드 더미로 변경: 가로 목록 구조가 달라짐
- 사진 전체 망점 처리: 음식 사진을 알아보기 어려움. 점무늬는 접시 테두리에만 사용

## 채택 전에 볼 점

- 원형 크롭은 실제 사진으로 확인해야 한다. YouTube 썸네일처럼 가로로 긴 이미지는 좌우가 많이 잘린다.
- 34px 요리 이름은 짧은 이름 기준이다. 긴 이름의 줄바꿈이나 축소 규칙이 필요하다.
- 기록이 없는 사용자의 초록 면은 이 시안에 없다.
- 글꼴은 Google Fonts의 Noto Sans KR을 불러온다. 오프라인에서는 시스템 글꼴로 보인다.
