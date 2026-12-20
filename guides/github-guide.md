# GitHub 최초 연결 및 사용 안내

Windows의 VS Code + Git Bash 환경을 기준으로 작성했습니다.

## 1. 프로젝트 열기

1. ZIP을 원하는 위치에 압축 해제합니다.
2. VS Code에서 File > Open Folder로 js-study 폴더 자체를 엽니다.
3. 터미널을 열고 pwd와 ls -a로 현재 위치를 확인합니다.
4. Node.js와 Git의 설치 여부를 확인합니다.

```bash
node -v
git --version
```

## 2. GitHub에 빈 저장소 만들기

[GitHub](https://github.com/)에 로그인한 다음 새 저장소를 생성합니다.

| 항목 | 권장값 |
| --- | --- |
| Repository name | js-study |
| Description | JavaScript 학습 기록 및 실습 코드 |
| Visibility | Private |
| README 초기 생성 | 하지 않음 |
| .gitignore 초기 생성 | 하지 않음 |
| License 초기 생성 | 하지 않음 |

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

```bash
git status
git pull --ff-only
```

원격을 연결한 뒤 사용합니다. 변경 파일이 남아 있거나 이력이 달라 pull이 실패하면 원인부터 확인합니다.

- notes/_template.md를 복사하여 날짜와 회차가 포함된 이름으로 저장합니다.
- practice 폴더에 해당 회차의 JS 파일을 생성합니다.

### 수업 중

- Markdown으로 필기를 직접 입력합니다.
- 실습 코드를 직접 작성하고 Node.js로 실행합니다.
- 과제, 질문, 오류와 해결 방법을 기록합니다.

### 수업 후

```bash
git status
git add .
git diff --staged
git commit -m "docs: 1회차 수업 정리"
git push
```

git add .는 저장소의 모든 학습 변경을 올려도 되는 경우에만 사용합니다. 특히 비밀정보나 불필요한 파일이 포함되지 않았는지 확인합니다.

## 6. 다른 컴퓨터에서 이어서 작업할 때

저장소를 처음 가져오는 컴퓨터에서는 원하는 상위 폴더에서 다음 명령을 입력합니다.

```bash
git clone https://github.com/YOUR_USERNAME/js-study.git
cd js-study
```

이미 복제한 컴퓨터에서는 반복해서 clone하지 않고 git pull --ff-only를 사용합니다.

## 7. 저장소 운영 규칙

- 처음에는 Private 저장소와 main 브랜치로 단순하게 운영합니다.
- 과외 선생님의 자료, 타인의 코드나 저작권 자료는 허락 없이 공개하지 않습니다.
- 계정 비밀번호, API 키, 토큰, 개인정보를 커밋하지 않습니다.
- 수업마다 의미 있는 커밋을 남기고, 완료 후 push합니다.
- 다른 컴퓨터에서 변경이 있었다면 시작 전에 원격을 확인합니다.
- Markdown 원본과 미리보기를 함께 확인합니다.

## 8. 참고 자료

- Git 문서: https://git-scm.com/doc
- GitHub 문서: https://docs.github.com/
- JavaScript 문서(MDN): https://developer.mozilla.org/ko/docs/Web/JavaScript
