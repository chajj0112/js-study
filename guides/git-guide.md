> [!abstract]- 목차
> #목차
>
> - [1. 자주 쓰는 명령어](#1-자주-쓰는-명령어)
> - [2. 평소 저장 순서](#2-평소-저장-순서)
> - [3. 회차별 브랜치](#3-회차별-브랜치)
> - [4. 회차 완료](#4-회차-완료)
> - [5. 커밋 메시지](#5-커밋-메시지)
> - [6. GitHub에서 확인](#6-github에서-확인)
> - [7. 다른 컴퓨터에서 가져오기](#7-다른-컴퓨터에서-가져오기)
> - [8. 현재 구조를 기록하기 전 확인](#8-현재-구조를-기록하기-전-확인)

**수정 → add(선택) → commit(내 컴퓨터에 기록) → push(GitHub 업로드)**

# 1. 자주 쓰는 명령어

| 목적 | 명령어 |
| --- | --- |
| 현재 브랜치와 변경 확인 | `git status` |
| add 전 변경 확인 | `git diff` |
| 파일 선택 | `git add 파일경로` |
| 커밋할 내용 확인 | `git diff --staged` |
| 기록 | `git commit -m "메시지"` |
| GitHub 업로드 | `git push` |
| 최신 내용 가져오기 | `git pull --ff-only` |
| 최근 기록 | `git log --oneline` |
| 파일의 add 취소 | `git restore --staged 파일경로` |

새 파일은 일반 `git diff`에 안 나온다. `git status`와 파일 본문을 확인한다.

---

# 2. 평소 저장 순서

파일 경로와 메시지를 이번 작업에 맞춰 바꾼다.

```bash
git status
git diff
git add lessons/lesson-02/lesson-02.md
git diff --staged
git commit -m "docs: 02회차 필기 정리"
git push
```

---

# 3. 회차별 브랜치

남은 변경을 커밋한 상태에서 한 줄씩 실행한다. 오류가 나면 그 단계에서 멈춘다.

| 상황 | 실행 순서 |
| --- | --- |
| 새 회차 | `git switch main` → `git pull --ff-only` → `git switch -c lesson/02` → `git push -u origin lesson/02` |
| 기존 회차 | `git switch lesson/02` → `git pull --ff-only` |

회차 번호만 바꿔 사용한다. `-c`와 `-u`는 새 회차를 처음 만들 때 사용한다.

---

# 4. 회차 완료

해당 회차의 변경을 모두 커밋한 뒤 실행한다.

```bash
git pull --ff-only
git push
git switch main
git pull --ff-only
git merge lesson/02
git push origin main
```

GitHub의 `main`에 반영된 것을 확인한 뒤 브랜치를 정리한다.

```bash
git branch -d lesson/02
git push origin --delete lesson/02
```

---

# 5. 커밋 메시지

| 작업 | 예시 |
| --- | --- |
| 필기 | `docs: 02회차 변수 정리` |
| 실습 | `practice: 02회차 변수 실습` |
| 과제 | `assignment: 02회차 과제 풀이` |
| 복습 | `review: 02회차 오답 정리` |
| 오타 | `fix: 변수명 오타 수정` |

충돌이나 push 오류는 메시지부터 확인한다. 해결하려고 `--force`나 `reset --hard`를 임의로 실행하지 않는다.

---

# 6. GitHub에서 확인

push 후 저장소에서 작업한 브랜치를 선택하고 수정 파일과 최근 커밋을 확인한다. lesson/02는 진행 중인 수업, main은 완료 후 병합한 기록이다.

---

# 7. 다른 컴퓨터에서 가져오기

처음에는 실제 저장소 주소로 바꿔 실행한다.

```bash
git clone https://github.com/YOUR_USERNAME/js-study.git
cd js-study
```

이미 가져온 폴더에서는 남은 변경을 커밋한 뒤 git fetch origin → git switch lesson/02 → git pull --ff-only 순서로 실행한다.

비밀번호·API 키·토큰은 올리지 않는다. MP4와 .obsidian/은 이 저장소의 Git 제외 대상이며, 녹화는 별도 백업한다.

---

# 8. 현재 구조를 기록하기 전 확인

2026-12-29 확인: 스테이징에는 옛 `concepts/`와 옛 이름의 수업노트가 남아 있고, 실제 파일은 `reference/`와 `lesson-02.md`를 사용한다. 스테이징은 커밋할 내용의 별도 보관 영역이므로, 현재 화면의 파일과 다를 수 있다.

| 이전 경로 | 현재 경로·관계 |
| --- | --- |
| `concepts/concepts.md` | `reference/reference.md`가 분야 목차 역할을 이어받음 |
| `concepts/variables.md` | `reference/javascript/variables.md`에 변수 주제를 보충 |
| `concepts/data-types.md` | `reference/javascript/data-types/data-types.md`에 공통 개념, `number.md`에 숫자 내용 |
| `lessons/20261221-lesson-02/20261221-lesson-02.md` | 현재 `lessons/lesson-02/lesson-02.md`. 정리 직전의 파일은 같은 폴더의 `lesson-02-original.md`로 별도 보존 |

경로와 내용으로 확인한 역할의 관계이며, Git이 이동으로 인식한 결과를 뜻하지 않는다. 옛 스테이징 필기와 이번 원본 보존본의 내용도 동일하다고 가정하지 않는다.

아래는 **승인 후 수행할 제안**이다. 2026-12-29 문서 정리 작업에서는 스테이징·커밋·푸시를 실행하지 않았다.

- `git status`, `git diff`, `git diff --staged`로 현재 파일과 커밋 대기 내용을 각각 검토한다. 필요하면 `git show :경로`로 옛 스테이징 본문도 확인한다.
- 옛 경로의 스테이징을 `git restore --staged -- 경로`로 해제할지 결정한다. `--staged`는 작업 파일을 되돌리는 명령과 다르며, 여기서는 해제할 경로를 명시한다.
- 현재 문서·원본 보존본·실습 파일 중 기록할 파일을 명시적으로 `git add -- 경로` 한다. 기존 `.vscode/settings.json` 변경은 별도 판단한다.
- 이미 디스크에서 사라진 옛 추적 파일은 구조 전환에 포함할지 검토한 뒤, 승인한 경로만 `git add -u -- 경로`로 반영한다. 이 명령은 실제 파일을 삭제하는 명령은 아니다.
- `git diff --staged --name-status`와 `git diff --staged`로 옛 구조만 남지 않았는지, 현재 Reference·필기·원본·선택한 코드가 포함됐는지 확인한다. `git status --short --untracked-files=all`로 빠진 새 파일도 확인한다.
- MP4·`.obsidian/`이 포함되지 않았는지 확인하고, 커밋·푸시는 각각 승인받아 실행한다. `git add .`로 무관한 변경까지 한 번에 포함하지 않는다.

로컬에 저장된 `origin/lesson/02`와의 차이는 마지막 원격 정보 기준이다. 최신 원격 상태 확인은 별도 네트워크 조회가 필요하다.

[가이드 목차](guides.md) · [홈](../README.md)
