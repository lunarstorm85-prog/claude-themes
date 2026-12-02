# Claude 앱 테마 모음

Claude 데스크톱·모바일 앱에서 쓰는 테마 모음입니다. 터미널과 편집기에서는 테마가 보이지 않습니다.

PC 데스크톱 앱의 로컬 세션(Code 탭, 내 PC 폴더)에서 보입니다. 클라우드 세션에서는 앱이 배경 그림을 그리지 않아 보이지 않습니다.

## 테마 목록

| 이름 | 설명 |
| --- | --- |
| xmas | 크리스마스 눈 내리는 밤. 천천히 반짝이는 트리 전구와 별, 불 켜진 눈 덮인 마을, 굴뚝 연기, 가끔 하늘을 지나는 썰매. 답이 끝나면 작은 종소리(데스크톱 앱에서 스피커를 켰을 때). 다크 모드 전용입니다. |
| hangang-night | 서울 한강 야경 (입체감 판). 정면·옆면·지붕 음영의 3D 빌딩, 원근으로 멀어지는 다리 위를 오가는 차량, 반포 무지개 분수, 강물에 비친 도시와 달, 남산타워·초고층 타워, 북한산 능선, 강 안개, 3분 주기로 뜨고 지는 달, 별똥별. 다크 모드 전용입니다. |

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

## 테마 바꾸기 · 상태 확인

```
/hangang
/xmas
```

두 테마를 모두 설치했으면 명령으로 바꿔 씁니다 (세션을 새로 열면 마지막에 불러온 테마가 적용됨). 그려지지 않으면 그 이유를 한 줄로 알려 줍니다.

크리스마스 테마 설치:

```
/plugin install xmas --marketplace lunarstorm85-prog/claude-themes
```

## 끄기

```
/plugin disable hangang-night
```

## 움직임 줄이기

기기의 '동작 줄이기' 설정이 켜져 있으면 데스크톱 앱은 움직임 없이 달이 하늘 가운데 뜬 정지 화면으로 보여 줍니다.
