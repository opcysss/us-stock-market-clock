// ========================================
// Main Application
// ========================================

class USStockMarketApp {
    constructor() {
        this.clock = null;
        this.accordion = null;
        this.daylight = null;
        this.currentTimeElement = document.getElementById('currentTime');
        this.statusIcon = document.getElementById('statusIcon');
        this.statusTitle = document.getElementById('statusTitle');
        this.statusDesc = document.getElementById('statusDesc');
        
        this.init();
    }
    
    init() {
        // DOM이 완전히 로드된 후 초기화
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initializeComponents();
            });
        } else {
            this.initializeComponents();
        }
    }
    
    initializeComponents() {
        // 시계 초기화
        this.clock = new HighResolutionClock('clockCanvas');
        
        // 아코디언 초기화
        this.accordion = new AccordionManager();
        
        // 섬머타임 관리자 초기화
        this.daylight = new DaylightSavingManager(this.clock);
        
        // 현재 시간 업데이트 시작
        this.startTimeUpdate();
        
        // 현재 시장 상태 업데이트
        this.updateMarketStatus();
        setInterval(() => this.updateMarketStatus(), 60000); // 1분마다 업데이트
        
        // 창 크기 변경 시 시계 재조정
        window.addEventListener('resize', () => {
            this.clock.resize();
        });
        
        // 페이지 가시성 변경 시
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.updateMarketStatus();
            }
        });
    }
    
    startTimeUpdate() {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            
            this.currentTimeElement.textContent = `${hours}:${minutes}:${seconds}`;
        };
        
        updateTime();
        setInterval(updateTime, 1000);
    }
    
    updateMarketStatus() {
        const now = new Date();
        const hour = now.getHours();
        const minute = now.getMinutes();
        const totalMinutes = hour * 60 + minute;
        
        // 섬머타임 적용 여부에 따라 시간 조정
        const isDaylight = this.daylight ? this.daylight.isDaylight : false;
        
        const status = this.getCurrentMarketStatus(totalMinutes, isDaylight);
        
        this.statusIcon.textContent = status.icon;
        this.statusTitle.textContent = status.title;
        this.statusDesc.textContent = status.description;
    }
    
    getCurrentMarketStatus(totalMinutes, isDaylight) {
        // 시간 범위 정의 (분 단위)
        const times = isDaylight ? {
            europe: 16 * 60,        // 16:00
            premarket: 17 * 60,     // 17:00
            indicators: 21 * 60 + 30, // 21:30
            regular: 22 * 60 + 30,  // 22:30
            burger: 1 * 60,         // 01:00
            power: 3 * 60,          // 03:00
            close: 5 * 60           // 05:00
        } : {
            europe: 17 * 60,        // 17:00
            premarket: 18 * 60,     // 18:00
            indicators: 22 * 60 + 30, // 22:30
            regular: 23 * 60 + 30,  // 23:30
            burger: 2 * 60,         // 02:00
            power: 4 * 60,          // 04:00
            close: 6 * 60           // 06:00
        };
        
        // 자정 넘어가는 시간 처리
        let adjustedMinutes = totalMinutes;
        if (totalMinutes < times.close && totalMinutes < 360) {
            adjustedMinutes = totalMinutes + 24 * 60;
        }
        
        // 현재 시간대 판단
        if (adjustedMinutes >= times.power && adjustedMinutes < times.close + 24 * 60) {
            return {
                icon: '🔥',
                title: '파워 아워',
                description: '최대 변동성 구간! 대규모 자금 이동 중. 데이 포지션 정리 및 스윙 진입 시간대입니다.'
            };
        } else if (adjustedMinutes >= times.regular + 24 * 60 && adjustedMinutes < times.power + 24 * 60) {
            return {
                icon: '📊',
                title: '미국 정규장 후반',
                description: '정규장 거래 중. 추세가 확립된 시간대입니다.'
            };
        } else if (adjustedMinutes >= times.burger + 24 * 60 && adjustedMinutes < times.regular + 24 * 60) {
            return {
                icon: '🍔',
                title: '버거타임',
                description: '유럽 폐장 및 미국 점심시간. 거래량 감소 구간. 포지션 재정비 시간입니다.'
            };
        } else if (adjustedMinutes >= times.regular && adjustedMinutes < times.burger + 24 * 60) {
            return {
                icon: '📈',
                title: '미국 정규장 개장',
                description: '최대 유동성 구간! NYSE, NASDAQ 개장. 본격적인 매매가 시작됩니다.'
            };
        } else if (totalMinutes >= times.indicators && totalMinutes < times.regular) {
            return {
                icon: '⚠️',
                title: '경제 지표 발표 시간',
                description: '최대 변동성 구간! CPI, NFP 등 주요 지표 발표. 급등락 주의!'
            };
        } else if (totalMinutes >= times.premarket && totalMinutes < times.indicators) {
            return {
                icon: '🌅',
                title: '프리장',
                description: '한국 투자자 활동 시간. 정규장 전 시장 분위기 파악 가능.'
            };
        } else if (totalMinutes >= times.europe && totalMinutes < times.premarket) {
            return {
                icon: '🇪🇺',
                title: '유럽 시장 개장',
                description: '유럽 주요 시장 개장. 선물 시장에 영향을 미치기 시작합니다.'
            };
        } else if (totalMinutes >= times.close && totalMinutes < times.europe) {
            return {
                icon: '😴',
                title: '시장 폐장',
                description: '정규장 및 애프터마켓 종료. 휴식 및 복기 시간입니다.'
            };
        } else {
            return {
                icon: '🌙',
                title: '애프터마켓',
                description: '정규장 종료 후 거래. 유동성이 낮아 스프레드 주의.'
            };
        }
    }
}

// 앱 시작
const app = new USStockMarketApp();

// 전역으로 접근 가능하도록 (디버깅용)
window.app = app;
