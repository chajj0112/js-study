# Git · GitHub 빠른 참고표

**수정 → add(선택) → commit(내 컴퓨터에 기록) → push(GitHub 업로드)**

## 1. 자주 쓰는 명령어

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

## 2. 평소 저장 순서

파일 경로와 메시지를 이번 작업에 맞춰 바꾼다.

```bash
git status
git diff
git add lessons/20261221-lesson-02/20261221-lesson-02.md
git diff --staged
git commit -m "docs: 02회차 필기 정리"
git push
```

## 3. 회차별 브랜치

남은 변경을 커밋한 상태에서 한 줄씩 실행한다. 오류가 나면 그 단계에서 멈춘다.

| 상황 | 실행 순서 |
| --- | --- |
| 새 회차 | `git switch main` → `git pull --ff-only` → `git switch -c lesson/02` → `git push -u origin lesson/02` |
| 기존 회차 | `git switch lesson/02` → `git pull --ff-only` |

회차 번호만 바꿔 사용한다. `-c`와 `-u`는 새 회차를 처음 만들 때 사용한다.

## 4. 회차 완료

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

## 5. 커밋 메시지

| 작업 | 예시 |
| --- | --- |
| 필기 | `docs: 02회차 변수 정리` |
| 실습 | `practice: 02회차 변수 실습` |
| 과제 | `assignment: 02회차 과제 풀이` |
| 복습 | `review: 02회차 오답 정리` |
| 오타 | `fix: 변수명 오타 수정` |

충돌이나 push 오류는 메시지부터 확인한다. 해결하려고 `--force`나 `reset --hard`를 임의로 실행하지 않는다.

## 6. GitHub에서 확인

push 후 저장소에서 작업한 브랜치를 선택하고 수정 파일과 최근 커밋을 확인한다. lesson/02는 진행 중인 수업, main은 완료 후 병합한 기록이다.

## 7. 다른 컴퓨터에서 가져오기

처음에는 실제 저장소 주소로 바꿔 실행한다.

```bash
git clone https://github.com/YOUR_USERNAME/js-study.git
cd js-study
```

이미 가져온 폴더에서는 남은 변경을 커밋한 뒤 git fetch origin → git switch lesson/02 → git pull --ff-only 순서로 실행한다.

비밀번호·API 키·토큰은 올리지 않는다. MP4와 .obsidian/은 이 저장소의 Git 제외 대상이며, 녹화는 별도 백업한다.
