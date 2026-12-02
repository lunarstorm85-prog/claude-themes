# Claude 앱 테마 모음

Claude 데스크톱·모바일 앱에서 쓰는 테마 모음입니다. 터미널과 편집기에서는 테마가 보이지 않습니다.

## 테마 목록

| 이름 | 설명 |
| --- | --- |
| hangang-night | 서울 한강 야경. 남산타워와 빌딩 불빛, 강물에 비친 빛, 다리 위를 오가는 차량(전조등·후미등), 3분 주기로 뜨고 지는 달, 가끔 떨어지는 별똥별. 다크 모드 전용입니다. |

## 설치

비공개 저장소이므로, 설치하는 PC에서 GitHub에 로그인되어 있고 이 저장소에 초대되어 있어야 합니다.

Claude Code 입력창에서:

```
/plugin install hangang-night --marketplace lunarstorm85-prog/claude-themes
```

처음이면 마켓플레이스 추가를 묻습니다. `y`를 누르고 설치 범위를 고릅니다.

터미널(셸)에서:

```
claude plugin install hangang-night --marketplace lunarstorm85-prog/claude-themes
```

설치한 뒤 새 세션을 열면 데스크톱·모바일 앱에 테마가 적용됩니다.

이미 설치했으면 최신판으로 올립니다:

```
/plugin update hangang-night
```

## 다시 적용 · 상태 확인

```
/hangang
```

테마를 다시 적용하고, 그려지지 않으면 그 이유를 한 줄로 알려 줍니다.

## 끄기

```
/plugin disable hangang-night
```

## 움직임 줄이기

기기의 '동작 줄이기' 설정이 켜져 있으면 데스크톱 앱은 움직임 없이 달이 하늘 가운데 뜬 정지 화면으로 보여 줍니다.
