# GitHub 최초 연결 및 사용 안내

Windows의 VS Code + Git Bash 환경을 기준으로 작성했습니다.

## 1. 프로젝트 열기

VS Code에서 File > Open Folder로 `js-study` 폴더를 열고 Git Bash 터미널에서 위치와 Git 설치 여부를 확인합니다.

```bash
pwd
ls -a
git --version
```

- 현재 프로젝트는 이미 원격 저장소에 연결되어 있습니다. `git branch -vv`에서 `main` 옆에 `[origin/main]`이 보이면 2~4단계를 건너뛰고 **5번 수업 루틴**부터 시작합니다.
- Git 이력이 없는 새 폴더를 처음 GitHub에 올릴 때만 2~4단계를 따릅니다. 기존 저장소를 다른 컴퓨터로 가져올 때는 6번을 참고합니다.

## 2. GitHub에 빈 저장소 만들기

[GitHub](https://github.com/)에 로그인한 다음 새 저장소를 생성합니다.

| 항목                 | 권장값                            |
| -------------------- | --------------------------------- |
| Repository name      | js-study                          |
| Description          | JavaScript 학습 기록 및 실습 코드 |
| Visibility           | Private                           |
| README 초기 생성     | 하지 않음                         |
| .gitignore 초기 생성 | 하지 않음                         |
| License 초기 생성    | 하지 않음                         |

로컬 프로젝트에 README와 .gitignore가 이미 있으므로 GitHub에는 빈 저장소를 만들어 초기 이력이 충돌하지 않게 합니다.

## 3. 로컬 Git 초기화

Git 사용자 이름과 이메일이 아직 설정되지 않았다면 [Git 가이드](git-guide.md)의 3번을 먼저 확인합니다.

js-study 폴더 터미널에서 다음 명령을 한 줄씩 직접 입력합니다.

```bash
git init
git add .
git status
git diff --staged
git commit -m "chore: JS 학습 저장소 초기 구성"
git branch -M main
```

## 4. 원격 저장소 연결

아래 YOUR_USERNAME을 실제 GitHub 사용자명으로 변경하거나 생성한 저장소의 HTTPS 주소를 사용합니다.

```bash
git remote add origin https://github.com/YOUR_USERNAME/js-study.git
git remote -v
git push -u origin main
```

- origin은 원격 저장소에 붙인 이름입니다.
- -u는 로컬 main과 원격 main의 추적 관계를 설정합니다.
- 인증 창이 나타나면 GitHub 인증 절차를 따릅니다. 계정 비밀번호나 토큰을 소스 코드에 적지 않습니다.
- 이미 origin이 있다면 git remote -v로 주소부터 확인합니다.
- 연결 후 GitHub에서 README와 폴더가 보이는지 확인합니다.

## 5. 평소 수업 학습 루틴

### 수업 시작 전

초기 설정을 마칠 때까지는 `main`에서 작업합니다. 설정 변경을 커밋하고 푸시한 뒤 [Git 가이드 5번](git-guide.md#5-회차별-작업-순서)에 따라 최신 `main`에서 `lesson/01`을 만듭니다. 진행 중인 회차는 기존 브랜치에서 이어 갑니다.

### 수업 중

개념이 왜 필요하고 예제가 어떤 원리로 동작하는지에 집중합니다. 다시 볼 부분은 녹화 시점이나 질문만 짧게 메모해 둡니다.

### 수업 후

1. **필기** — [필기 템플릿](../lessons/_template.md)을 `lessons/lesson-01/notes.md`로 복사합니다. 녹화본을 보며 핵심 개념을 내 말로 정리합니다.
2. **실습과 과제** — 필요할 때만 같은 폴더에 `practice.js`와 `assignment.js`를 만듭니다. 예상 결과를 적고 직접 코드를 작성한 뒤 실행 결과와 풀이 과정을 `notes.md`에 남깁니다.
3. **복습** — 같은 필기에 오류 원인, 해결 방법과 남은 질문을 이어 적습니다.
4. **진도 기록** — [README](../README.md)에 회차별로 한 줄씩 기록합니다. [Markdown 가이드](markdown-guide.md)를 참고해 필기 링크를 추가하고 회차 상태를 갱신합니다.

01회차 작업은 모두 `lesson/01`에서 진행합니다. [커밋 메시지 규칙](git-guide.md#6-커밋-메시지-작성-규칙)에 따라 필기는 `docs`, 실습은 `practice`, 과제는 `assignment`, 복습은 `review`로 구분합니다. 푸시 후 GitHub에서 해당 브랜치를 선택해 README 링크를 확인합니다.

AI는 개념을 이해하거나 내 설명을 점검하는 데 활용합니다. 수업에서 AI 코딩 에이전트를 도입하기 전까지 실습과 과제 코드 작성은 직접 합니다.

### 회차 마무리

학습과 진도 기록을 마치면 [Git 가이드 7번](git-guide.md#7-회차-완료-후-병합과-정리)에 따라 `lesson/01`을 `main`에 병합하고 푸시합니다. GitHub의 `main`에 반영된 것을 확인한 뒤 로컬과 원격의 회차 브랜치를 삭제합니다. 다음 수업은 최신 `main`에서 `lesson/02`로 시작합니다.

## 6. 다른 컴퓨터에서 이어서 작업할 때

저장소를 처음 가져오는 컴퓨터에서는 원하는 상위 폴더에서 다음 명령을 입력합니다.

```bash
git clone https://github.com/YOUR_USERNAME/js-study.git
cd js-study
```

이미 복제한 컴퓨터에서는 다시 복제할 필요가 없습니다. 변경 사항이 없는 상태에서 `git fetch origin`으로 원격 정보를 갱신합니다. 진행 중인 회차는 `git switch lesson/01`로 이동한 뒤 `git pull --ff-only`로 최신 커밋을 가져옵니다.

## 7. 저장소 운영 규칙

- 저장소는 Private을 권장합니다. 초기 설정은 `main`에서 진행하고, 수업은 회차별 브랜치 하나로 관리합니다.
- 과외 선생님의 자료, 타인의 코드나 저작권 자료는 허락 없이 공개하지 않습니다.
- 계정 비밀번호, API 키, 토큰, 개인정보를 커밋하지 않습니다.
- 수업마다 의미 있는 커밋을 남기고, 완료 후 push합니다.
- 다른 컴퓨터에서 변경이 있었다면 시작 전에 원격을 확인합니다.
- Markdown 원본과 미리보기를 함께 확인합니다.

## 8. 참고 자료

- Git 문서: https://git-scm.com/doc
- GitHub 문서: https://docs.github.com/
- JavaScript 문서(MDN): https://developer.mozilla.org/ko/docs/Web/JavaScript
