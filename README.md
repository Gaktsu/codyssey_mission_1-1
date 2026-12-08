# Gaktsu Portfolio

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 내 저장소 목록을 불러와 Projects 섹션에 동적으로 렌더링합니다.

- **배포 URL**: https://gaktsu.github.io/codyssey_mission_1-1/
- **저장소**: https://github.com/Gaktsu/codyssey_mission_1-1

## 사용 기술

| 구분 | 내용 |
|---|---|
| HTML | 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| CSS | CSS 변수, Flexbox, Grid(`auto-fit` + `minmax`), 모바일 퍼스트 미디어 쿼리 |
| JavaScript | ES6+, DOM API, `fetch` + `async/await`, Intersection Observer, localStorage |
| 외부 리소스 | Google Fonts (Noto Sans KR) |
| 배포 | GitHub Pages |

## 폴더 구조

```
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── theme.js       # 다크 모드 (localStorage + prefers-color-scheme)
│   ├── nav.js         # 햄버거 메뉴, 부드러운 스크롤, 스크롤 이벤트
│   ├── typing.js      # Hero 타이핑 효과
│   ├── animation.js   # 스크롤 애니메이션 (Intersection Observer)
│   ├── projects.js    # GitHub API 연동, 언어 필터
│   └── form.js        # 문의 폼 유효성 검사
├── images/
│   └── profile.svg
└── README.md
```

## 주요 기능

- **반응형 레이아웃**: 모바일 → 768px(태블릿) → 1024px(데스크톱)
- **햄버거 메뉴**: 768px 미만에서 표시, `classList.toggle('active')`로 열고 닫기
- **부드러운 스크롤**: 메뉴 클릭 시 해당 섹션으로 이동
- **다크 모드**: 토글 시 테마 전환, localStorage에 저장되어 새로고침 후에도 유지
- **스크롤 애니메이션**: 섹션이 화면에 들어오면 페이드 인
- **GitHub 프로젝트**: 로딩 / 성공 / 에러(재시도 버튼) / 빈 상태 UI
- **폼 유효성 검사**: 필수값 + 이메일 형식 검사, 필드 아래 에러 메시지, 제출 시 성공 메시지

### 기준값

| 항목 | 값 | 위치 |
|---|---|---|
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 | `js/nav.js` `HEADER_SCROLL_THRESHOLD` |
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 이상 | `js/nav.js` `TOP_BUTTON_THRESHOLD` |
| Intersection Observer threshold | **0.2** | `js/animation.js` `THRESHOLD` |
| 메시지 최소 길이 | **10자** | `js/form.js` |

## 상태 → 렌더링 흐름

| 기능 | 이벤트 | 상태 | 화면 변화 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 `click` | `theme` (`light` / `dark`) | `<html data-theme>` 변경 → CSS 변수 교체 |
| 프로젝트 로딩 | 페이지 로드, 재시도 `click` | `status` (`loading` / `success` / `error`) | 스피너 / 카드 목록 / 에러 메시지 |
| 언어 필터 | 필터 버튼 `click` | `filter` | `array.filter()` 결과로 카드 목록 다시 그리기 |
| 폼 검사 | `input`, `submit` | 필드별 에러 메시지 | 에러 문구, 테두리 색상, 성공 메시지 |

## 보너스 과제

- [x] 언어별 프로젝트 필터링 (`array.filter()`)
- [x] Hero 타이핑 효과
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`)
- [ ] 폼 실제 전송 (Formspree / EmailJS)

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱](images/screenshots/desktop.png) | ![모바일](images/screenshots/mobile.png) | ![다크 모드](images/screenshots/dark.png) |

## 로컬 실행

VS Code의 **Live Server** 확장에서 `index.html`을 우클릭한 뒤 **Open with Live Server**를 선택합니다.

> GitHub API는 인증 없이 시간당 60회까지만 호출할 수 있습니다. 한도를 넘으면(403) 에러 화면이 표시됩니다.
