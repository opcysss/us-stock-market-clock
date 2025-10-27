# 🇺🇸 미국 주식시장 시간표 (US Stock Market Schedule)

한국 투자자를 위한 인터랙티브 미국 주식시장 **24시간 시계** 웹앱입니다.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🌐 Live Demo
**배포 링크**: `https://[your-username].github.io/us-stock-market-clock`

> 📌 GitHub Pages로 배포하면 위 주소로 접속 가능합니다!

## ✨ 주요 기능

### 📊 **고화질 원형 시계**
- **Retina 디스플레이 최적화** (2x, 3x DPI 지원)
- 실시간으로 움직이는 시계바늘
- 24시간 한눈에 파악 가능
- 시간대별 색상 구분
- 초슬림 바늘 디자인 (2px)

### 🔄 **섬머타임 토글**
- EST (동부 표준시) ↔️ EDT (동부 일광절약시간) 원터치 전환
- 모든 시간이 자동으로 1시간 조정
- 시각적 피드백 제공

### 📱 **아코디언 UI**
- 각 시간대 카드 클릭 시 상세 정보 펼쳐짐
- 특징, 투자 팁, 주의사항 포함
- 부드러운 애니메이션 효과

### 🎨 **iOS 블랙테마 디자인**
- Apple 디자인 가이드라인 준수
- 글래스모피즘 (Glassmorphism) 효과
- 다크모드 최적화
- 모던하고 세련된 인터페이스

### ⚡ **실시간 시장 상태**
- 현재 어느 구간인지 자동 표시
- 아이콘과 설명으로 직관적 이해
- 매분 자동 업데이트

## 🕐 주요 시간대

### 📅 **EST (표준시) 기준** - 11월~3월

| 시간 (KST) | 이벤트 | 특징 |
|-----------|--------|------|
| 17:00 | 🇪🇺 유럽 시장 개장 | 유럽 기관 자금 유입 시작 |
| 18:00 | 🌅 프리장 개시 | 한국 투자자 활동 시간 |
| 22:30 | ⚠️ 경제 지표 발표 | **최대 변동성 구간** |
| 23:30 | 📈 정규장 개장 | **최대 유동성** (NYSE, NASDAQ) |
| 02:00 | 🍔 버거타임 | 유럽 폐장, 거래량 감소 |
| 04:00~ | 🔥 파워 아워 | **변동성 최고조**, 종가 매매 |
| 06:00 | 🌙 정규장 폐장 | 정규장 종료 |

### 📅 **EDT (서머타임) 기준** - 3월~11월

모든 시간이 **1시간 빨라집니다**:
- 유럽 개장: 16:00
- 프리장: 17:00
- 경제 지표: 21:30
- 정규장 개장: 22:30
- 버거타임: 01:00
- 파워 아워: 03:00~
- 폐장: 05:00

## 🎯 각 시간대별 상세 정보

### 1️⃣ 유럽 시장 개장 (17:00)
**특징:** 유럽 증시가 열리며 미국 선물 시장에 영향  
**투자 팁:** FTSE 100, DAX 지수 모니터링  
**주의:** 아직 미국 정규장 전이라 거래량 제한적

### 2️⃣ 프리장 개시 (18:00)
**특징:** 한국 투자자들이 가장 활발하게 거래  
**투자 팁:** 기업 실적 발표, 야간 뉴스 체크  
**주의:** 스프레드가 넓을 수 있음

### 3️⃣ 경제 지표 발표 (22:30) ⚠️
**특징:** NFP, CPI, PPI 등 핵심 지표 발표  
**투자 팁:** 발표 전 포지션 축소, 스탑로스 필수  
**주의:** 급격한 가격 변동, 초보자 관망 권장

### 4️⃣ 정규장 개장 (23:30) 📈
**특징:** 최대 유동성, 본격적인 매매 시작  
**투자 팁:** 개장 30분은 관망, 추세 확립 후 진입  
**주의:** 개장 직후 급등락 가능

### 5️⃣ 버거타임 (02:00) 🍔
**특징:** 유럽 폐장 + 미국 점심시간  
**투자 팁:** 포지션 점검, 오후 전략 수립  
**주의:** 오후 추세 전환 가능성

### 6️⃣ 파워 아워 (04:00~) 🔥
**특징:** 하루 중 최대 거래량, 펀드 자금 대량 이동  
**투자 팁:** 단타 기회, 데이 포지션 정리  
**주의:** 가장 위험하고 기회 많은 시간, 종가 직전 5분 극변동

### 7️⃣ 정규장 폐장 (06:00) 🌙
**특징:** 정규장 종료, 애프터마켓 시작  
**투자 팁:** 매매 복기, 내일 전략 수립  
**주의:** 애프터마켓 유동성 매우 낮음

## 🛠️ 기술 스택

- **HTML5** - 시맨틱 마크업
- **CSS3** - 글래스모피즘, 애니메이션
- **JavaScript (ES6+)** - 클래스 기반 구조
- **Canvas API** - 고해상도 시계 렌더링
- **iOS Design System** - Apple 컬러 팔레트

## 📱 반응형 디자인

- ✅ 모바일 (iPhone, Android)
- ✅ 태블릿 (iPad)
- ✅ 데스크톱 (Mac, PC)
- ✅ Retina/HiDPI 디스플레이

## 🚀 사용 방법

1. 웹브라우저에서 `index.html` 열기
2. 상단 토글로 EST/EDT 선택
3. 원형 시계로 현재 시간대 확인
4. 각 시간대 카드를 클릭하여 상세 정보 확인

## 📂 프로젝트 구조

```
├── index.html          # 메인 HTML
├── css/
│   └── style.css      # iOS 블랙테마 스타일
├── js/
│   ├── clock.js       # 고해상도 시계 (Retina 대응)
│   ├── accordion.js   # 아코디언 UI
│   ├── daylight.js    # 섬머타임 관리
│   └── main.js        # 메인 앱
└── README.md          # 프로젝트 문서
```

## 🎨 디자인 특징

### 글래스모피즘 (Glassmorphism)
- 반투명 배경 (`rgba(28, 28, 30, 0.72)`)
- 블러 효과 (`backdrop-filter: blur(20px)`)
- 미묘한 테두리와 그림자
- 깊이감 있는 레이어링

### iOS 컬러 시스템
- **Blue** (#0A84FF) - 유럽 개장
- **Green** (#32D74B) - 프리장
- **Orange** (#FF9F0A) - 경제 지표
- **Green2** (#30D158) - 정규장
- **Yellow** (#FFD60A) - 버거타임
- **Red** (#FF453A) - 파워 아워
- **Gray** (#98989F) - 폐장

### 애니메이션
- ✨ Fade In (카드 진입)
- 🔄 Pulse (상태 아이콘)
- 📊 Smooth Expand (아코디언)
- 🎯 Scale Touch (터치 피드백)

## 🔧 주요 클래스

### `HighResolutionClock`
- Retina 디스플레이 대응 (DPR 자동 감지)
- Canvas 고해상도 렌더링
- 실시간 시계바늘 애니메이션
- 섬머타임 자동 조정

### `AccordionManager`
- 카드 클릭 시 펼치기/접기
- 부드러운 전환 애니메이션
- 햅틱 피드백 (지원 기기)

### `DaylightSavingManager`
- EST ↔️ EDT 토글
- 전체 UI 자동 업데이트
- 시간 표시 자동 조정

### `USStockMarketApp`
- 전체 앱 초기화 및 관리
- 실시간 시간 업데이트
- 현재 시장 상태 판단

## 🎯 권장 브라우저

- ✅ Safari (iOS/macOS)
- ✅ Chrome/Edge (최신 버전)
- ✅ Firefox (최신 버전)
- ⚠️ IE는 지원하지 않음

## 📌 TODO / 향후 개선 사항

- [ ] PWA 지원 (오프라인 사용)
- [ ] 알림 기능 (중요 시간대 알림)
- [ ] 경제 캘린더 통합
- [ ] 다크/라이트 모드 토글
- [ ] 언어 선택 (한국어/영어)
- [ ] 시간대 즐겨찾기
- [ ] 위젯 모드

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능

## 👨‍💻 제작

Made for Korean Investors 🇰🇷 · 2024

---

## 🚀 배포 방법

### GitHub Pages로 무료 배포 (추천)
자세한 배포 가이드는 **[DEPLOY.md](DEPLOY.md)** 참고!

**빠른 배포 (3가지 방법):**

#### 1️⃣ GitHub Desktop 사용 (초보자 추천)
1. GitHub Desktop 설치
2. 프로젝트 폴더 추가
3. Commit & Publish
4. Settings > Pages 활성화

#### 2️⃣ Git 명령어 사용
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/[username]/us-stock-market-clock.git
git push -u origin main
```

#### 3️⃣ 웹에서 드래그 앤 드롭
1. GitHub.com에서 새 Repository 생성
2. 파일 업로드
3. Settings > Pages 활성화

### 배포 후
- 🌐 **URL**: `https://[your-username].github.io/us-stock-market-clock`
- 📱 **모바일 홈 화면 추가** 가능
- 🔗 **친구들과 공유**

---

## 📂 프로젝트 구조

```
us-stock-market-clock/
├── index.html              # 메인 HTML
├── README.md              # 프로젝트 문서
├── DEPLOY.md              # 배포 가이드
├── .gitignore             # Git 제외 파일
├── css/
│   └── style.css          # iOS 블랙테마 스타일
└── js/
    ├── clock.js           # 글래스모피즘 시계
    ├── accordion.js       # 아코디언 UI
    ├── daylight.js        # 섬머타임 관리
    └── main.js            # 메인 앱
```

---

## 🤝 기여하기

Pull Request는 언제나 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📧 문의

프로젝트 관련 문의나 제안사항이 있으시면 Issue를 등록해주세요!

---

## ⭐ Star 주세요!

이 프로젝트가 도움이 되셨다면 ⭐ Star를 눌러주세요!

---

**Happy Trading! 📈🚀**
