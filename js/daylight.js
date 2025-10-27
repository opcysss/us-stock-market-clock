// ========================================
// Daylight Saving Time Toggle
// ========================================

class DaylightSavingManager {
    constructor(clockInstance) {
        this.clock = clockInstance;
        this.toggle = document.getElementById('daylightToggle');
        this.toggleDesc = document.getElementById('toggleDesc');
        this.estBadge = document.getElementById('estBadge');
        this.edtBadge = document.getElementById('edtBadge');
        
        // 시간대별 시간 표시 요소
        this.timeElements = {
            europe: document.getElementById('time-europe'),
            premarket: document.getElementById('time-premarket'),
            indicators: document.getElementById('time-indicators'),
            regular: document.getElementById('time-regular'),
            burger: document.getElementById('time-burger'),
            power: document.getElementById('time-power'),
            close: document.getElementById('time-close')
        };
        
        this.isDaylight = false;
        this.init();
    }
    
    init() {
        // 토글 이벤트 리스너
        this.toggle.addEventListener('change', () => {
            this.isDaylight = this.toggle.checked;
            this.updateAll();
        });
        
        // 초기 상태 업데이트
        this.updateAll();
    }
    
    updateAll() {
        this.updateToggleUI();
        this.updateTimeDisplay();
        this.clock.updateDaylightSaving(this.isDaylight);
        
        // 햅틱 피드백
        if (navigator.vibrate) {
            navigator.vibrate(20);
        }
    }
    
    updateToggleUI() {
        if (this.isDaylight) {
            this.toggleDesc.textContent = '서머타임 (EDT) 적용 중';
            this.estBadge.classList.remove('active');
            this.edtBadge.classList.add('active');
        } else {
            this.toggleDesc.textContent = '표준시 (EST) 적용 중';
            this.estBadge.classList.add('active');
            this.edtBadge.classList.remove('active');
        }
    }
    
    updateTimeDisplay() {
        if (this.isDaylight) {
            // EDT 시간 (섬머타임 - 1시간 빠름)
            this.timeElements.europe.textContent = '16:00 KST';
            this.timeElements.premarket.textContent = '17:00 KST';
            this.timeElements.indicators.textContent = '21:30 KST';
            this.timeElements.regular.textContent = '22:30 KST';
            this.timeElements.burger.textContent = '01:00 KST';
            this.timeElements.power.textContent = '03:00 KST ~';
            this.timeElements.close.textContent = '05:00 KST';
        } else {
            // EST 시간 (표준시)
            this.timeElements.europe.textContent = '17:00 KST';
            this.timeElements.premarket.textContent = '18:00 KST';
            this.timeElements.indicators.textContent = '22:30 KST';
            this.timeElements.regular.textContent = '23:30 KST';
            this.timeElements.burger.textContent = '02:00 KST';
            this.timeElements.power.textContent = '04:00 KST ~';
            this.timeElements.close.textContent = '06:00 KST';
        }
    }
    
    // 자동으로 섬머타임 감지 (선택사항)
    autoDetectDaylightSaving() {
        const now = new Date();
        const month = now.getMonth();
        
        // 대략적인 섬머타임 기간 (3월 둘째 일요일 ~ 11월 첫째 일요일)
        // 실제로는 더 정확한 계산이 필요
        const isDaylightPeriod = month >= 2 && month <= 10;
        
        if (isDaylightPeriod !== this.isDaylight) {
            this.toggle.checked = isDaylightPeriod;
            this.isDaylight = isDaylightPeriod;
            this.updateAll();
        }
    }
}

// Export for use in main.js
window.DaylightSavingManager = DaylightSavingManager;
