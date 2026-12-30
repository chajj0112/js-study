---
cssclasses:
  - syntax-reference
---

> [!abstract]- 목차
> #목차
>
> - [1. 필기 문법](#1-필기-문법)
> - [2. 코드 블록과 표](#2-코드-블록과-표)
> - [3. 콜아웃](#3-콜아웃)
> - [4. 해시태그](#4-해시태그)
> - [5. 체크박스](#5-체크박스)
> - [6. 단축키 · Windows](#6-단축키--windows)
> - [7. 필기 위치](#7-필기-위치)
> - [8. 링크 규칙](#8-링크-규칙)
> - [9. 그래프와 복습](#9-그래프와-복습)
> - [10. 그래프 색상과 크기](#10-그래프-색상과-크기)

왼쪽은 실제 예시, 오른쪽은 입력 문법. 추가 종류는 접힌 상자에 모았다.

# 1. 필기 문법

- 큰 주제: `# 1. 제목` → 빨강. 중간 주제: `## 1) 제목` → 노랑. 작은 주제: `### ① 제목` → 초록.
- 하위 번호: 상위 주제마다 다시 시작. 번호는 제목에만 사용하며 본문은 `-` 목록.
- 큰 주제 사이: `---` 한 개. 해당 주제의 보충 콜아웃까지 끝난 뒤 배치. 소제목·목록·콜아웃 사이에는 추가하지 않기.
- 굵게 표시: 핵심 용어·결론 중심. 문장 전체를 반복해서 강조하지 않기.
- 기본 정의·용어: 짧은 명사형. 설명을 단어 몇 개로 지나치게 줄이거나 긴 문장으로 풀어 쓰지 않기.
- Obsidian의 자동 파일명 아래에 같은 이름의 표제를 반복하지 않기. 첫 주제·정의에서 이름이 겹치면 `기본 개념`·`정의`로 구분.
- HTML·CSS 속성·이벤트 종류: 이름·역할·값 비교표.
- 기본 정의: 목록. 선언·대입·연산·값의 변화: 묶은 코드와 짧은 주석.
- 수업 핵심 설명: 본문. 추가 배경·실무·질문: 각 큰 주제 끝의 접힌 콜아웃. Reference와 같은 문법·예제 반복 제외.

> [!syntax-labels]
> **실제 예시**
>
> **입력 문법**

> [!syntax-row]
> > [!syntax-preview]
> > # 1. 큰 제목
>
> > [!syntax-source]
> > ` # 1. 큰 제목 `

> [!syntax-row]
> > [!syntax-preview]
> > ## 1) 중간 제목
>
> > [!syntax-source]
> > ` ## 1) 중간 제목 `

> [!syntax-row]
> > [!syntax-preview]
> > ### ① 작은 제목
>
> > [!syntax-source]
> > ` ### ① 작은 제목 `

> [!syntax-row]
> > [!syntax-preview]
> > **굵게**
>
> > [!syntax-source]
> > ` **굵게** `

> [!syntax-row]
> > [!syntax-preview]
> > *기울임*
>
> > [!syntax-source]
> > ` *기울임* `

> [!syntax-row]
> > [!syntax-preview]
> > ==형광펜==
>
> > [!syntax-source]
> > ` ==형광펜== `

> [!syntax-row]
> > [!syntax-preview]
> > ~~취소선~~
>
> > [!syntax-source]
> > ` ~~취소선~~ `

> [!syntax-row]
> > [!syntax-preview]
> > `console.log()`
>
> > [!syntax-source]
> > `` `console.log()` ``

> [!syntax-row]
> > [!syntax-preview]
> > > 인용문
>
> > [!syntax-source]
> > ` > 인용문 `

> [!syntax-row]
> > [!syntax-preview]
> > - 목록
>
> > [!syntax-source]
> > ` - 목록 `

> [!syntax-row]
> > [!syntax-preview]
> > 1. 번호 목록
>
> > [!syntax-source]
> > ` 1. 번호 목록 `

> [!syntax-row]
> > [!syntax-preview]
> > #복습
>
> > [!syntax-source]
> > ` #복습 `

> [!syntax-row]
> > [!syntax-preview]
> > ---
>
> > [!syntax-source]
> > ` --- `

이미지 `![설명](이미지경로.png)` (경로는 실제 이미지로 교체) · 노트 내용 삽입 `![[reference/javascript/variables]]`

---

# 2. 코드 블록과 표

> [!syntax-labels]
> **실제 예시**
>
> **입력 문법**

> [!syntax-row]
> > [!syntax-preview]
> > ```js
> > console.log("Hello");
> > ```
>
> > [!syntax-source]
> > ````markdown
> > ```js
> > console.log("Hello");
> > ```
> > ````

> [!syntax-row]
> > [!syntax-preview]
> > | 개념 | 설명 |
> > | --- | --- |
> > | 변수 | 데이터를 저장하기 위한 메모리 공간 |
>
> > [!syntax-source]
> > ````markdown
> > | 개념 | 설명 |
> > | --- | --- |
> > | 변수 | 데이터를 저장하기 위한 메모리 공간 |
> > ````

코드 블록은 백틱 3개로 시작하고 끝낸다. 시작 백틱 뒤에 언어를 적는다. 예: ```` ```js ````

| 언어 지정자 | 용도 |
| --- | --- |
| `js` | JavaScript |
| `ts` | TypeScript |
| `html` | HTML |
| `css` | CSS |
| `json` | JSON |
| `bash` | Bash 명령어 |
| `powershell` | Windows PowerShell |
| `python` | Python |
| `markdown` | Markdown |
| `text` | 일반 텍스트 및 폴더 구조 |

표는 첫 줄 제목, 둘째 줄 구분선, 셋째 줄부터 내용. 각 줄의 칸 수를 맞춘다.

---

# 3. 콜아웃

- 기본 형식: `> [!종류]- 제목`. 학습용 콜아웃은 모두 **기본 접힘**으로 작성.
- 배치: 해당 큰 주제의 본문·표·코드·소제목을 먼저 작성한 뒤 보충 콜아웃을 모으기. 문서 전체 하단으로 옮기지 않기.
- 예외: 목차·수업 자료 안내는 상단. 이 가이드의 `syntax-*` 시연 블록은 기존 배치 유지.
- 필수 사용 규칙·주의점: 본문. 추가 배경·질문: 큰 주제 끝의 콜아웃. 기술 오류는 본문에 바로 고치고 정정 전용 콜아웃은 만들지 않기.
- 제목: 주제·요점이 드러나는 짧은 단일 제목. 대시 부제·여러 문장 나열 제외.
- 본문 첫 줄: 내용에 맞는 해시태그 필수.
- 본문: 짧은 목록·표·코드 중심. 긴 문단을 그대로 넣지 않기.

> [!syntax-labels]
> **실제 예시**
>
> **입력 문법**

> [!syntax-row]
> > [!syntax-preview]
> > > [!note]- 파일명은 HTML과 JS가 달라도 됨
> > > #메모
>
> > [!syntax-source]
> > ` > [!note]- 메모 `
> >
> > 보충 설명, 작성 관례

> [!syntax-row]
> > [!syntax-preview]
> > > [!question]- 변수는 왜 필요한가?
> > > #질문
>
> > [!syntax-source]
> > ` > [!question]- 질문 `
> >
> > 수업 중 궁금했던 내용 및 답변

> [!syntax-row]
> > [!syntax-preview]
> > > [!info]- HTML의 등장 배경
> > > #배경지식
>
> > [!syntax-source]
> > ` > [!info]- 배경지식 `
> >
> > 관련 개념, 역사적 배경

> [!syntax-row]
> > [!syntax-preview]
> > > [!tip]- 외부 JS 파일로 나누어 협업
> > > #실무
>
> > [!syntax-source]
> > ` > [!tip]- 실무 팁 `
> >
> > 실무 활용 방식 및 노하우

> [!syntax-row]
> > [!syntax-preview]
> > > [!warning]- 공백·줄바꿈은 모두 지워도 될까?
> > > #중요
>
> > [!syntax-source]
> > ` > [!warning]- 주의사항 `
> >
> > 혼동하기 쉬운 개념 및 문법

> [!syntax-row]
> > [!syntax-preview]
> > > [!example]- 변수에 숫자를 저장하고 출력
> > > #실습
>
> > [!syntax-source]
> > ` > [!example]- 예시 `
> >
> > 개념 이해를 위한 사례

> [!syntax-row]
> > [!syntax-preview]
> > > [!abstract]- 이번 수업의 핵심
> > > #복습
>
> > [!syntax-source]
> > ` > [!abstract]- 핵심 정리 `
> >
> > 주요 학습 내용 요약

> [!syntax-row]
> > [!syntax-preview]
> > > [!todo]- 모듈 시스템은 이후 수업에서 학습
> > > #추후학습
>
> > [!syntax-source]
> > ` > [!todo]- 추후 학습 `
> >
> > 이후 학습할 개념

> [!syntax-row]
> > [!syntax-preview]
> > > [!bug]- 글자 크기는 font-size
> > > #오류
>
> > [!syntax-source]
> > ` > [!bug]- 오류 `
> >
> > 실습 중 발생한 오류 및 해결 방법

> [!example]- 추가 콜아웃 종류
> #실습
> > [!syntax-row]
> > > [!syntax-preview]
> > > > [!success]- 콘솔 출력이 예상 결과와 일치
> > > > #실습
> >
> > > [!syntax-source]
> > > ` > [!success]- 성공·완료 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > > [!failure]- 예상과 실제 출력의 차이 확인
> > > > #오류
> >
> > > [!syntax-source]
> > > ` > [!failure]- 실패 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > > [!danger]- 재대입하면 기존 값이 바뀜
> > > > #중요
> >
> > > [!syntax-source]
> > > ` > [!danger]- 위험 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > > [!quote]- 사람이 이해할 수 있는 코드 작성
> > > > #메모
> >
> > > [!syntax-source]
> > > ` > [!quote]- 인용 `
>

## 1) 제목과 본문

> [!syntax-row]
> > [!syntax-preview]
> > > [!question]- 변수는 왜 필요한가?
> > > #질문
> > > 변수는 왜 필요한가?
>
> > [!syntax-source]
> > ````markdown
> > > [!question]- 변수는 왜 필요한가?
> > > #질문
> > > 변수는 왜 필요한가?
> > ````

`[!question]` 종류 · 뒤의 글 제목 · 다음 줄 본문.

## 2) 접기

> [!syntax-row]
> > [!syntax-preview]
> > > [!question]- 기본 접힘
> > > #질문
> > > 펼치면 보이는 내용.
>
> > [!syntax-source]
> > ````markdown
> > > [!question]- 기본 접힘
> > > #질문
> > > 펼치면 보이는 내용.
> > ````

- `-`: 기본 접힘. **이 프로젝트의 학습용 콜아웃에 사용.**
- 문법 참고: `+`는 기본 펼침, 기호를 생략하면 접기 기능 없음.
- 색상·아이콘과 `syntax-*` 문법표 레이아웃은 기존 테마·CSS 유지.

---

# 4. 해시태그

- **콜아웃**: 보충 설명·주의·질문을 접어 두는 데 사용.
- **해시태그**: 검색·분류에 사용. 모든 학습용 콜아웃 본문 첫 줄에 작성.

## 1) 내용 분류

| 태그 | 사용 목적 |
| --- | --- |
| `#질문` | 수업 중 발생한 질문 |
| `#메모` | 별도로 기억할 내용 |
| `#목차` | 문서의 큰 주제로 이동 |
| `#배경지식` | 관련 개념 및 배경 설명 |
| `#실무` | 실무 활용 및 개발 관례 |
| `#중요` | 반드시 기억해야 하는 내용 |
| `#오류` | 실습 중 발생한 오류 |

## 2) 학습 상태

| 태그 | 사용 목적 |
| --- | --- |
| `#미해결` | 아직 해결하지 못한 내용 |
| `#복습` | 다시 공부해야 하는 내용 |
| `#추후학습` | 이후 학습할 내용 |

기존 `#더알아보기`도 유지하며, 관련 내용을 더 찾아볼 때 쓴다.

## 3) 문서 분류

| 태그 | 사용 목적 |
| --- | --- |
| `#JavaScript` | JavaScript 관련 노트 |
| `#HTML` | HTML 관련 노트 |
| `#CSS` | CSS 관련 노트 |
| `#수업노트` | 회차별 수업 기록 |
| `#실습` | 실습 기록 |
| `#과제` | 과제 기록 |

## 4) 작성 위치

> [!syntax-labels]
> **실제 예시**
>
> **입력 문법**

> [!syntax-row]
> > [!syntax-preview]
> > **문서 전체**
> > 노트 상단 속성의 `tags`에 JavaScript, 수업노트 추가
>
> > [!syntax-source]
> > ```yaml
> > ---
> > tags:
> >   - JavaScript
> >   - 수업노트
> > ---
> > ```

> [!syntax-row]
> > [!syntax-preview]
> > **본문의 특정 내용**
> > > [!question]- 변수는 왜 필요한가?
> > > #질문 #미해결
> > > 답변을 받은 뒤 여기에 정리한다.
>
> > [!syntax-source]
> > ````markdown
> > > [!question]- 변수는 왜 필요한가?
> > > #질문 #미해결
> > > 답변을 받은 뒤 여기에 정리한다.
> > ````

상단 속성은 파일 맨 위의 `---` 안에 작성한다. 이미 속성이 있으면 그 안에 `tags`만 추가한다. 속성에서는 `#` 없이, 본문에서는 `#`을 붙이고 태그 사이를 띄운다. 본문 태그도 해당 노트의 검색에 포함된다. ([태그](https://obsidian.md/help/tags))

답변을 받으면 `#미해결`, 복습을 마치면 `#복습`을 지운다. 추후 학습을 마친 항목은 `#추후학습`을 지운다.

---

# 5. 체크박스

> [!syntax-labels]
> **실제 예시**
>
> **입력 문법**

> [!syntax-row]
> > [!syntax-preview]
> > - [ ] 할 일
>
> > [!syntax-source]
> > ` - [ ] 할 일 `

> [!syntax-row]
> > [!syntax-preview]
> > - [/] 진행 중
>
> > [!syntax-source]
> > ` - [/] 진행 중 `

> [!syntax-row]
> > [!syntax-preview]
> > - [x] 완료
>
> > [!syntax-source]
> > ` - [x] 완료 `

> [!syntax-row]
> > [!syntax-preview]
> > - [?] 질문
>
> > [!syntax-source]
> > ` - [?] 질문 `

> [!syntax-row]
> > [!syntax-preview]
> > - [!] 중요
>
> > [!syntax-source]
> > ` - [!] 중요 `

> [!syntax-row]
> > [!syntax-preview]
> > - [*] 별표
>
> > [!syntax-source]
> > ` - [*] 별표 `

> [!syntax-row]
> > [!syntax-preview]
> > - [-] 취소
>
> > [!syntax-source]
> > ` - [-] 취소 `

> [!example]- 추가 체크박스 표시 12가지
> #실습
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [>] 전달·이월
> >
> > > [!syntax-source]
> > > ` - [>] 전달·이월 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [<] 일정 잡기
> >
> > > [!syntax-source]
> > > ` - [<] 일정 잡기 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - ["] 인용
> >
> > > [!syntax-source]
> > > ` - ["] 인용 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [l] 위치
> >
> > > [!syntax-source]
> > > ` - [l] 위치 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [b] 북마크
> >
> > > [!syntax-source]
> > > ` - [b] 북마크 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [i] 정보
> >
> > > [!syntax-source]
> > > ` - [i] 정보 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [S] 저축
> >
> > > [!syntax-source]
> > > ` - [S] 저축 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [I] 아이디어
> >
> > > [!syntax-source]
> > > ` - [I] 아이디어 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [p] 장점
> >
> > > [!syntax-source]
> > > ` - [p] 장점 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [c] 단점
> >
> > > [!syntax-source]
> > > ` - [c] 단점 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [u] 상승
> >
> > > [!syntax-source]
> > > ` - [u] 상승 `
>
> > [!syntax-row]
> > > [!syntax-preview]
> > > - [d] 하락
> >
> > > [!syntax-source]
> > > ` - [d] 하락 `
>

| 문법 | 사용 상황 |
| --- | --- |
| `- [?]` | 한 줄짜리 질문 |
| `- [ ] 질문 #질문` | 아직 답변을 받지 못한 질문 |
| `- [!]` | 중요한 내용 |
| `- [*]` | 기억해 둘 내용 |
| `> [!question]` | 질문과 답변을 함께 기록 |

미완료 질문 검색용으로는 `- [ ] 질문 #질문`을 쓰고, 답변을 받으면 `[x]`로 바꾼다. 특수 체크박스의 아이콘·색상은 테마에 따라 다르며, `- [?]`처럼 기호가 든 항목은 미완료로 검색되지 않을 수 있다. 표시와 검색 상태는 별개이므로, 미완료 검색에는 일반 체크박스 `[ ]`를 쓴다.

---

# 6. 단축키 · Windows

| 기능 | 키 |
| --- | --- |
| 노트 찾기 / 새 노트 | `Ctrl + O` / `Ctrl + N` |
| 읽기 ↔ 편집 | `Ctrl + E` |
| 현재 노트 / 전체 검색 | `Ctrl + F` / `Ctrl + Shift + F` |
| 기능 찾기 (개요, 백링크 등) | `Ctrl + P` |
| 목록 들여쓰기 | 목록 항목에서 `Tab` |
| 목록 내어쓰기 | 목록 항목에서 `Shift + Tab` |
| 굵게 | `Ctrl + B` |
| 기울임 | `Ctrl + I` |
| 실행 취소 | `Ctrl + Z` |
| 다시 실행 | `Ctrl + Shift + Z` / `Ctrl + Y` |
| 편집 중 링크 열기 | `Ctrl + 클릭` |
| 그래프 | `Ctrl + G` |
| 콜아웃 밖으로 나오기 | 내용 끝에서 `Enter` 두 번 |
| 영상 5초 뒤로 / 앞으로 | `Alt + Shift + ←` / `Alt + Shift + →` |

현재 `.obsidian/hotkeys.json`에는 영상 이동 키 두 개만 별도 지정되어 있다. 추가한 편집 키는 기본값이며 사용자 지정 키와 충돌하지 않는다. 굵게·기울임 등 명령 키는 설정 → 단축키에서 확인한다. ([편집 키](https://obsidian.md/help/Editing%2Band%2Bformatting/Editing%2Bshortcuts) · [들여쓰기](https://obsidian.md/help/syntax#Nesting%20lists))

영상 단축키는 Media Speed Enhancer를 사용한다. 영상 버튼에 포커스가 있어 반응하지 않으면 필기 영역을 클릭한 뒤 누른다.

---

# 7. 필기 위치

| 위치 | 내용 |
| --- | --- |
| `lessons/lesson-02/lesson-02.md` | 수업 필기, 질문, 실습 결과 |
| 수업 폴더의 `labs/` · `tasks/` · `sandbox/` | 수업 실습 · 과제 · 개인 실험 코드 |
| `reference/` | 기술 분야·주제별 개념, 문법, 규칙, 속성, 연산자 |
| `reference/javascript/data-types/` | 자료형 공통 개념과 개별 자료형. 현재는 Number |
| `guides/` | 도구 사용법, 단축키, 작업 명령어 |

- 수업일: 수업노트 상단 속성에 `수업일: 2026-12-21`처럼 기록. `tags`와 같은 `---` 영역에 작성하며 본문에서 반복하지 않기.
- 영상·목차·Reference·홈·원본 링크: 상단의 접힌 `수업 자료` 안내에 모아 각 자료의 역할 표시.

**연결 기준** README → 수업·Reference·가이드 목차. Reference → 기술 분야 → 학습 주제 → 세부 주제. 관련 지식과 학습한 수업도 서로 연결한다.

- 수업노트: 수업 흐름·핵심 설명·비유. 추가 배경·실무·질문은 각 큰 주제 끝의 접힌 콜아웃.
- JS 실행 방법·실습 파일 연결은 수업노트에 유지. 이어지는 배경 이야기는 원인에서 결과까지 하나로 정리.
- Reference: 전공 입문서 수준의 기본 정의·문법·묶음 코드 예제. 학습한 범위에서 작성.
- 같은 문법·예제를 수업노트에 다시 작성하지 않고 해당 주제의 Reference 연결.
- 기술 오류: 검증 후 Reference 본문에 정확한 내용으로 반영. 정정 이력·정정 전용 콜아웃은 학습 문서에 추가하지 않기.
- 출처·검증 근거 섹션: 학습 문서에 추가하지 않음.

---

# 8. 링크 규칙

**기본 형식** `[표시명](경로/파일명.md)` — GitHub에서도 사용 가능.

- 다른 파일: 변수·HTML·CSS·Number·옵시디언 가이드처럼 내용을 알아볼 수 있는 표시명. 확장자는 표시하지 않고 파일 처음으로 연결.
- 같은 파일: 어디서 연결해도 같은 표시명 사용. 파일명·경로는 그대로 유지.
- 문서 상단: 접힌 `목차` 콜아웃과 `#목차`. 큰 주제별 내부 링크만 배치.
- 같은 파일의 세부 항목을 가리키는 링크가 한곳에 여러 개라면 파일 링크 하나로 통합.
- 본문의 개념 링크: 대상 문서에 있는 내용을 한 줄로 안내. `syntax.md`의 표시명은 Syntax.
- HTML·JS 파일: Markdown 링크 없이 파일명·경로만 코드 표기로 안내. 실행 예제의 `script src`는 유지.

| 링크를 적는 곳 | 입력 예시 |
| --- | --- |
| 수업 기록 목차 → 2회차 | `[2회차 수업노트](lesson-02/lesson-02.md)` |
| 가이드 목차 → 개별 가이드 | `[옵시디언 가이드](obsidian-guide.md)` |
| Reference 목차 → JavaScript | `[JavaScript](javascript/javascript.md)` |
| JavaScript 목차 → 자료형 | `[자료형](data-types/data-types.md)` |
| 자료형 목차 → Number | `[Number](number.md)` |
| 2회차 필기 → Reference | `[변수](../../reference/javascript/variables.md)` |
| 변수 Reference → 학습한 수업 | `[2회차 수업노트](../../lessons/lesson-02/lesson-02.md)` |

- 경로는 **작성 중인 파일의 폴더**에서 출발. `../`는 위로 한 단계, `../../`는 두 단계.
- 폴더 구분은 `/`. 대상 파일이 있어야 이동할 수 있다.
- 문서 안의 큰 주제는 `[1. 필기 문법](#1-필기-문법)`처럼 연결. 위 목차 콜아웃에서 사용.
- 옵시디언 전용 형식은 `[[variables]]`. 폴더를 지정하면 `[[reference/javascript/variables]]`처럼 보관함 루트 기준으로 쓴다.

**자동완성 설정** 설정 → 파일 및 링크 → 위키링크 사용 끄기 → 새 링크 형식을 현재 파일 기준 상대 경로로 선택. 이후 `[[` 입력 → 기존 노트 선택.

위 내용은 상대경로 링크를 만드는 방법이다. 2026-12-29 확인한 `.obsidian/app.json`에는 해당 설정값이 명시되어 있지 않아 실제 자동 생성 방식은 확인하지 못했다. 이번 정리에서는 설정을 변경하지 않고 문서에 상대경로 Markdown 링크를 작성했다.

---

# 9. 그래프와 복습

검색은 `Ctrl + Shift + F`로 연다. 아래 검색어를 그대로 입력한다.

| 하고 싶은 일 | 방법 |
| --- | --- |
| 노트 연결 | 본문에 다른 노트로 가는 링크 작성 |
| 현재 개념 주변만 보기 | `Ctrl + P` → 로컬 그래프 |
| 공부 노트만 보기 | 그래프 필터 `path:lessons OR path:reference` |
| 사용법만 보기 | 그래프 필터 `path:guides` |
| 전체 학습 묶음만 보고 싶을 때 | 그래프 필터 `path:lessons OR path:reference OR path:guides OR file:README` |
| 미완료 질문 찾기 | 전체 검색에 `task-todo:"#질문"` |
| 해시태그별 노트 찾기 | `tag:#JavaScript` · `tag:#메모` 등 |
| 미해결 질문 찾기 · 콜아웃 포함 | `block:(#질문 #미해결)` — 같은 블록에 두 태그 작성 |
| 모든 미해결 내용 찾기 | `tag:#미해결` |
| 복습 대상 찾기 | `tag:#복습` |
| 추후 학습 내용 찾기 | `tag:#추후학습` · 기존 기록은 `tag:#더알아보기` |

태그를 클릭해도 해당 태그의 노트를 검색한다. 수업·Reference 노트로 좁히려면 검색어 뒤에 `(path:lessons OR path:reference)`를 붙인다. ([검색](https://obsidian.md/help/Plugins/Search))

같은 폴더에 넣거나 같은 단어를 쓰는 것만으로는 선이 생기지 않는다. 그래프에서 태그 연결을 보려면 필터의 **태그** 표시를 켠다.

2026-12-29의 저장된 `.obsidian/graph.json`은 검색 필터가 빈 문자열이며 태그·첨부파일 표시는 꺼져 있다. 위 검색어는 필요할 때 사용하는 예시이고 현재 적용된 기본값이 아니다. 실제 설정과 화면 배치는 유지했다.

---

# 10. 그래프 색상과 크기

2026-12-29 `.obsidian/graph.json`의 실제 저장값을 기준으로 적었다. 예전 설명의 노랑·파랑·보라 배치와 달라 문서만 바로잡았으며 설정은 바꾸지 않았다.

| 구분 | 현재 색상 | 저장값 |
| --- | --- | --- |
| README | 자홍 | `#f56bff` |
| guides/ · 목차와 가이드 | 빨강 | `#d65c5c` |
| lessons/ · 목차와 수업 필기 | 연두 | `#cafe62` |
| reference/ · 목차와 기술 지식 | 파랑 | `#5c9aff` |

그래프 오른쪽 위 설정 → 그룹에서 색상을 바꾼다. 그룹 검색어는 file:README, path:lessons, path:guides, path:reference를 각각 입력한다. 그룹은 색상을 지정하며 점들을 하나로 합치거나 위치를 고정하지 않는다.

기본 그래프는 전체 점 크기를 조절할 수 있다. 특정 목차만 크기를 지정하는 설정은 없으며, 해당 노트를 참조하는 노트가 많아지면 점이 커진다. 크기를 키우기 위한 링크는 추가하지 않는다.

저장된 `.obsidian/workspace.json`의 일부 패널에는 현재 없는 `recordings/lesson-01/20261214-lesson-01.mp4` 경로가 남아 있다. 최근 열기 목록에도 이전 `concepts/` 경로가 있다. 문서 본문의 링크 오류와는 구분하며, 화면 설정을 임의로 수정하지 않았다.

[가이드 목차](guides.md) · [홈](../README.md)
