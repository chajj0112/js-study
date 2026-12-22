# Git 명령어 및 사용 규칙

Git은 로컬 파일의 변경 이력을 관리하는 도구입니다. GitHub는 Git 저장소를 원격으로 보관하고 공유할 수 있는 서비스입니다.

## 1. 기본 개념

| 용어                | 뜻                                   |
| ------------------- | ------------------------------------ |
| Repository (저장소) | 파일과 변경 이력을 관리하는 프로젝트 |
| Working tree        | 현재 편집 중인 파일                  |
| Staging area        | 다음 커밋에 넣을 변경사항            |
| Commit              | 선택한 변경 내용을 기록한 시점       |
| Branch              | 독립적인 작업 흐름                   |
| Remote              | 연결된 원격 저장소                   |
| Push                | 로컬 커밋을 원격에 전송              |
| Pull                | 원격 변경사항을 가져와 통합          |

변경 흐름: 수정 → git add → git commit → git push

## 2. 터미널에서 내가 있는 위치 확인

Git Bash 기준입니다.

| 명령어        | 기능           | 사용 규칙                            |
| ------------- | -------------- | ------------------------------------ |
| `pwd`         | 현재 위치 확인 | 명령어 실행 전 작업 위치 확인        |
| `ls`          | 파일 목록      | 숨김 파일은 `ls -a`                  |
| `cd js-study` | 폴더 이동      | 해당 폴더가 현재 위치 안에 있어야 함 |
| `cd ..`       | 상위 폴더 이동 | 점 두 개                             |
| `clear`       | 화면 정리      | 파일을 삭제하지 않음                 |

## 3. Git 초기 설정 (최초 1회)

```bash
git --version
git config --global user.name "YOUR_NAME"
git config --global user.email "YOUR_EMAIL"
git config --global --list
```

- YOUR_NAME, YOUR_EMAIL은 자신의 GitHub 커밋에 사용할 정보로 변경합니다.
- 이메일 공개를 원하지 않으면 GitHub에서 제공하는 noreply 주소를 사용할 수 있습니다.
- --global은 현재 컴퓨터의 사용자 전체 저장소에 적용됩니다.
- 회사 등 다른 저장소의 설정에 영향을 주고 싶지 않다면 프로젝트에서 --global 없이 설정합니다.
- git config는 GitHub 로그인 그 자체가 아닙니다.

## 4. 필수 명령어

| 명령어                   | 기능                                       | 사용 규칙                     |
| ------------------------ | ------------------------------------------ | ----------------------------- |
| `git init`               | 새 로컬 저장소 시작                        | 프로젝트 루트에서 최초 1회    |
| `git status`             | 변경 및 스테이징 상태                      | 작업 전후 항상 확인           |
| `git diff`               | 아직 스테이징하지 않은 추적 파일 변경 확인 | add 전에 검토                 |
| `git diff --staged`      | 스테이징된 변경 확인                       | commit 전에 검토              |
| `git add 파일경로`       | 특정 파일 스테이징                         | 필요한 파일만 선택            |
| `git add .`              | 현재 폴더 아래 변경 전체 스테이징          | 포함할 내용을 먼저 확인       |
| `git commit -m "메시지"` | 변경 이력 기록                             | 작업 단위별 메시지            |
| `git log --oneline`      | 커밋 이력 간략히 보기                      | 최신 이력 확인                |
| `git remote -v`          | 원격 저장소 주소 확인                      | push 전 목적지 확인           |
| `git push`               | 커밋 업로드                                | 최초에는 upstream 설정 필요   |
| `git pull --ff-only`     | 원격 변경사항 반영                         | 작업 전, 깨끗한 상태에서 실행 |

## 5. 회차별 작업 순서

초기 설정은 `main`에서 마치고 커밋한 뒤 `git push`로 올립니다. 첫 수업부터는 **회차마다 브랜치 하나**를 만들고, 필기·실습·과제·복습은 **커밋 메시지**로 구분합니다.

| 브랜치      | 용도                                      |
| ----------- | ----------------------------------------- |
| `main`      | 초기 설정과 완료한 회차의 학습 기록       |
| `lesson/01` | 01회차 필기, 실습, 과제, 복습과 진도 기록 |
| `lesson/02` | 02회차 학습 전체                          |

### 새 회차 시작

저장소 최상위 폴더에서 `git status`로 미커밋 변경이 없는지 확인한 뒤 진행합니다. 회차 번호는 폴더명과 같은 두 자리로 맞춥니다.

```bash
git switch main
git pull --ff-only
git switch -c lesson/01
git push -u origin lesson/01
```

`-c`는 브랜치를 만들면서 이동하고, `-u`는 로컬 브랜치와 원격 브랜치를 연결합니다. 두 옵션은 회차를 처음 시작할 때만 사용합니다.

### 진행 중인 회차 이어서 작업

작업 중인 파일을 정리한 뒤 기존 브랜치로 이동합니다. 이미 해당 브랜치에 있다면 전환은 생략합니다.

```bash
git switch lesson/01
git pull --ff-only
```

### 작업 단위로 커밋하고 푸시하기

아래는 `lesson/01`에서 필기와 실습을 차례로 작성하는 예시입니다. 각 작업을 마칠 때마다 해당 명령만 실행합니다. 실습 결과도 같은 회차의 `notes.md`에 적습니다.

```bash
git status
git diff

git add lessons/lesson-01/notes.md README.md
git diff --staged
git commit -m "docs: 01회차 변수 개념 정리와 필기 링크 추가"

git add lessons/lesson-01/practice.js lessons/lesson-01/notes.md
git diff --staged
git commit -m "practice: 01회차 변수 실습과 예상 결과 비교"

git push
git status
```

- 새 파일은 일반 `git diff`에 표시되지 않습니다. `git status`로 경로를 확인하고, 매번 `git diff --staged`에 이번 커밋에 넣을 내용만 있는지 확인합니다.
- 과제는 `git add lessons/lesson-01/assignment.js lessons/lesson-01/notes.md`로 코드와 풀이 과정을 함께 선택합니다.
- 복습은 같은 필기에 이어 쓰고 `git add lessons/lesson-01/notes.md`로 선택해 `review` 유형으로 커밋합니다.
- `git push`는 커밋한 내용만 원격에 전송합니다.

## 6. 커밋 메시지 작성 규칙

수업 관련 커밋은 `유형: 01회차 작업 내용` 형식으로 작성합니다. 회차와 무관한 초기 설정이나 프로젝트 작업은 회차를 생략합니다.

| 유형       | 예시                               |
| ---------- | ---------------------------------- |
| docs       | `docs: 01회차 변수 개념 정리`      |
| practice   | `practice: 01회차 변수 선언 실습`  |
| assignment | `assignment: 01회차 과제 풀이`     |
| review     | `review: 01회차 오답 및 복습 정리` |
| fix        | `fix: 01회차 변수명 오타 수정`     |
| feat       | `feat: 계산기 기능 구현`           |
| refactor   | `refactor: 중복 코드 정리`         |
| chore      | `chore: 학습 폴더 초기 구성`       |

- 한 커밋에는 관련된 변경만 포함합니다.
- 무엇을 했는지 짧고 구체적으로 작성합니다.
- 위 유형은 이 학습 저장소의 자체 규칙이며 Git에서 강제하는 문법은 아닙니다.
- 커밋 전 변경 내용과 비밀정보 포함 여부를 확인합니다.

## 7. 회차 완료 후 병합과 정리

### 학습 기록을 main에 반영하기

해당 회차의 학습과 README 진도 기록을 마치고 모든 변경을 커밋합니다. `git status`에서 현재 브랜치가 `lesson/01`이고 남은 변경이 없는지 확인합니다. 아래 명령은 한 줄씩 실행하고 오류가 나면 그 단계에서 멈춥니다.

```bash
git pull --ff-only
git push
git switch main
git pull --ff-only
git merge lesson/01
git push origin main
```

### 병합한 브랜치 정리하기

GitHub에서 `main`에 해당 회차의 파일과 커밋이 반영됐는지 확인한 뒤 실행합니다. 첫 줄은 로컬 브랜치, 두 번째 줄은 GitHub의 원격 브랜치를 삭제합니다. 병합한 커밋은 `main`에 남습니다.

```bash
git branch -d lesson/01
git push origin --delete lesson/01
```

다음 수업을 시작할 때 5번의 새 회차 시작 절차에서 `lesson/01`을 `lesson/02`로 바꿉니다.

## 8. 실수 및 오류 대응

| 상황                      | 확인/대응                                        |
| ------------------------- | ------------------------------------------------ |
| 현재 경로가 저장소가 아님 | pwd, ls -a로 확인 후 올바른 폴더로 이동          |
| nothing to commit         | git status로 변경 여부와 저장 여부 확인          |
| 파일을 잘못 add함         | git restore --staged 파일경로 (커밋이 존재할 때) |
| push 거부 또는 pull 실패  | git status, git remote -v 확인 후 원인을 파악    |
| 충돌 발생                 | 충돌 내용을 확인하고 선생님과 함께 해결          |

- git restore --staged는 스테이징만 취소하며 일반적으로 작업 파일 내용은 유지합니다. 첫 커밋 전에는 git rm --cached 파일경로를 검토하되, 정확한 파일만 지정합니다.
- git reset --hard, git clean -fd, git push --force 등 데이터를 잃거나 원격 이력을 바꿀 수 있는 명령은 이해하기 전에는 사용하지 않습니다.
- .gitignore에 추가해도 이미 커밋된 비밀정보가 기록에서 없어지지는 않습니다.
- 오류를 무조건 해결하려고 명령어를 반복 입력하지 말고 먼저 메시지를 읽습니다.

## 9. 직접 타이핑 연습

- [ ] `git status`로 현재 회차 브랜치와 변경 상태 확인
- [ ] 필기 파일 작성 및 저장
- [ ] 기존 파일은 `git diff`로, 새 파일은 편집기에서 내용 확인
- [ ] git add로 스테이징
- [ ] git diff --staged로 재확인
- [ ] git commit으로 기록
- [ ] git log --oneline으로 이력 확인
- [ ] git push로 원격 저장소에 반영
