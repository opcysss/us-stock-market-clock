# 🚀 GitHub 배포 가이드

## 📁 프로젝트 구조
```
us-stock-market-clock/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── clock.js
    ├── accordion.js
    ├── daylight.js
    └── main.js
```

---

## 🔧 방법 1: GitHub Desktop 사용 (초보자 추천) ⭐

### 1️⃣ GitHub Desktop 설치
1. https://desktop.github.com/ 접속
2. "Download for Windows/Mac" 클릭
3. 설치 후 GitHub 계정으로 로그인

### 2️⃣ 새 Repository 만들기
1. GitHub Desktop 실행
2. `File` → `New Repository` 클릭
3. 정보 입력:
   - **Name**: `us-stock-market-clock`
   - **Description**: `한국 투자자를 위한 미국 주식시장 24시간 시계`
   - **Local Path**: 프로젝트 저장할 폴더 선택
   - ✅ **Initialize this repository with a README** 체크 해제
4. `Create Repository` 클릭

### 3️⃣ 파일 복사
1. 생성된 폴더에 모든 파일 복사:
   ```
   index.html
   README.md
   css/style.css
   js/clock.js
   js/accordion.js
   js/daylight.js
   js/main.js
   ```

### 4️⃣ Commit & Push
1. GitHub Desktop에서 변경사항 확인
2. 왼쪽 하단 **Summary** 입력: `Initial commit - 24시간 시계 추가`
3. `Commit to main` 클릭
4. 상단 `Publish repository` 클릭
5. ✅ **Keep this code private** 체크 해제 (공개)
6. `Publish Repository` 클릭

### 5️⃣ GitHub Pages 배포
1. GitHub 웹사이트 접속: https://github.com
2. 내 Repository (`us-stock-market-clock`) 클릭
3. `Settings` 탭 클릭
4. 왼쪽 메뉴에서 `Pages` 클릭
5. **Source** 섹션:
   - Branch: `main` 선택
   - Folder: `/ (root)` 선택
6. `Save` 클릭
7. 🎉 배포 완료! (1-2분 소요)
8. 배포 URL: `https://[your-username].github.io/us-stock-market-clock`

---

## 💻 방법 2: Git 명령어 사용 (개발자용)

### 1️⃣ Git 설치 확인
```bash
git --version
```

### 2️⃣ 프로젝트 폴더로 이동
```bash
cd /path/to/your/project
```

### 3️⃣ Git 초기화
```bash
git init
git add .
git commit -m "Initial commit - 24시간 시계 추가"
```

### 4️⃣ GitHub Repository 생성
1. https://github.com/new 접속
2. Repository 이름: `us-stock-market-clock`
3. Public 선택
4. README 체크 해제
5. `Create repository` 클릭

### 5️⃣ Remote 연결 & Push
```bash
git remote add origin https://github.com/[your-username]/us-stock-market-clock.git
git branch -M main
git push -u origin main
```

### 6️⃣ GitHub Pages 배포
```bash
# Settings > Pages > Source: main branch로 설정
# 또는 gh-pages 브랜치 사용:
git checkout -b gh-pages
git push origin gh-pages
```

---

## 🌐 방법 3: 웹에서 직접 업로드 (가장 간단!)

### 1️⃣ GitHub 접속
https://github.com/new

### 2️⃣ Repository 생성
- Repository name: `us-stock-market-clock`
- Description: `한국 투자자를 위한 미국 주식시장 24시간 시계`
- Public 선택
- `Create repository` 클릭

### 3️⃣ 파일 업로드
1. `uploading an existing file` 클릭
2. 모든 파일 드래그 앤 드롭:
   ```
   index.html
   README.md
   css/style.css (폴더 구조 유지)
   js/clock.js
   js/accordion.js
   js/daylight.js
   js/main.js
   ```
3. Commit message: `Initial commit`
4. `Commit changes` 클릭

### 4️⃣ GitHub Pages 활성화
1. `Settings` 탭
2. 왼쪽 `Pages` 메뉴
3. Source: `main` branch 선택
4. `Save` 클릭

---

## ✅ 배포 확인

### 배포 URL
```
https://[your-username].github.io/us-stock-market-clock
```

### 확인 사항
- ✅ 시계가 정상 작동하는가?
- ✅ 섬머타임 토글이 동작하는가?
- ✅ 아코디언 카드가 펼쳐지는가?
- ✅ 모바일에서도 잘 보이는가?

---

## 🔄 업데이트 방법

### GitHub Desktop 사용 시
1. 파일 수정
2. GitHub Desktop 열기
3. 변경사항 확인
4. Summary 입력: `업데이트 내용`
5. `Commit to main` 클릭
6. `Push origin` 클릭

### Git 명령어 사용 시
```bash
git add .
git commit -m "업데이트: 새로운 기능 추가"
git push
```

---

## 📱 공유하기

### 배포 완료 후
1. **URL 공유**: `https://[your-username].github.io/us-stock-market-clock`
2. **QR 코드 생성**: https://www.qr-code-generator.com/
3. **모바일 홈 화면 추가**:
   - iOS: Safari → 공유 → 홈 화면에 추가
   - Android: Chrome → 메뉴 → 홈 화면에 추가

---

## 🎯 추천 워크플로우

### 초보자
1. ✅ **GitHub Desktop** 사용 (가장 쉬움)
2. ✅ 폴더에 파일 복사
3. ✅ Commit & Publish
4. ✅ GitHub Pages 활성화

### 개발자
1. ✅ Git 명령어 사용
2. ✅ 자동 배포 설정 (GitHub Actions)
3. ✅ 커스텀 도메인 연결

---

## ⚠️ 주의사항

### 파일 구조 유지
```
반드시 폴더 구조를 그대로 유지:
- css/style.css
- js/*.js
```

### 대소문자 구분
- 파일명 정확히: `index.html` (소문자)
- 폴더명 정확히: `css/`, `js/` (소문자)

### 한글 파일명 피하기
- ❌ `스타일.css`
- ✅ `style.css`

---

## 🛠️ 문제 해결

### 페이지가 안 보여요
1. Settings > Pages에서 Source 확인
2. 1-2분 기다리기 (배포 시간)
3. 캐시 삭제 (Ctrl + F5)

### CSS/JS가 안 불러와져요
1. 파일 경로 확인: `css/style.css`, `js/clock.js`
2. 폴더 구조 확인
3. 대소문자 확인

### 404 에러
1. Repository 이름 확인
2. index.html 파일 존재 확인
3. GitHub Pages 활성화 확인

---

## 📚 참고 자료

- GitHub Desktop: https://desktop.github.com/
- GitHub Pages 가이드: https://pages.github.com/
- Git 기초: https://git-scm.com/book/ko/v2

---

## 🎉 완료!

배포 성공하시면:
```
https://[your-username].github.io/us-stock-market-clock
```
이 주소로 전 세계 어디서나 접속 가능합니다! 🌍✨

Happy Trading! 📈🚀
