// ========================================
// Apple Glassmorphism 24시간 시계
// ========================================

class HighResolutionClock {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.dpr = window.devicePixelRatio || 1;
        
        // 시간대 데이터
        this.timeZones = [
            { start: 17, end: 18, name: '유럽 개장', color: '#0A84FF', icon: '🇪🇺' },
            { start: 18, end: 22.5, name: '프리장', color: '#32D74B', icon: '🌅' },
            { start: 22.5, end: 23.5, name: '경제지표', color: '#FF9F0A', icon: '⚠️' },
            { start: 23.5, end: 24, name: '정규장 시작', color: '#30D158', icon: '📈' },
            { start: 0, end: 2, name: '정규장', color: '#30D158', icon: '📈' },
            { start: 2, end: 4, name: '버거타임', color: '#FFD60A', icon: '🍔' },
            { start: 4, end: 6, name: '파워아워', color: '#FF453A', icon: '🔥' },
            { start: 6, end: 17, name: '폐장', color: '#48484A', icon: '🌙' }
        ];
        
        this.isDaylightSaving = false;
        this.init();
        this.startAnimation();
    }
    
    init() {
        // 반응형 크기
        const maxSize = Math.min(window.innerWidth - 60, 400);
        this.size = maxSize;
        
        this.canvas.style.width = this.size + 'px';
        this.canvas.style.height = this.size + 'px';
        this.canvas.width = this.size * this.dpr;
        this.canvas.height = this.size * this.dpr;
        
        this.ctx.scale(this.dpr, this.dpr);
        this.ctx.imageSmoothingEnabled = true;
        this.ctx.imageSmoothingQuality = 'high';
        
        this.center = this.size / 2;
        this.radius = this.size * 0.35;
    }
    
    draw() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.size, this.size);
        
        // 1. 글래스모피즘 배경
        this.drawGlassBackground();
        
        // 2. 시간대 색상 링
        this.drawColorRing();
        
        // 3. 내부 원 (글래스)
        this.drawInnerCircle();
        
        // 4. 시간 마커
        this.drawTimeMarkers();
        
        // 5. 시간 레이블
        this.drawTimeLabels();
        
        // 6. 시계 바늘
        this.drawClockHand();
        
        // 7. 중앙 점
        this.drawCenterDot();
    }
    
    drawGlassBackground() {
        const ctx = this.ctx;
        const outerRadius = this.radius + 30;
        
        // 외부 글로우
        const gradient = ctx.createRadialGradient(
            this.center, this.center, this.radius,
            this.center, this.center, outerRadius
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.03)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.beginPath();
        ctx.arc(this.center, this.center, outerRadius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
    }
    
    drawColorRing() {
        const ctx = this.ctx;
        const ringRadius = this.radius + 15;
        const ringWidth = 12;
        
        this.timeZones.forEach(zone => {
            const startAngle = (zone.start / 24 * Math.PI * 2) - Math.PI / 2;
            const endAngle = (zone.end / 24 * Math.PI * 2) - Math.PI / 2;
            
            // 색상 그라데이션 링
            ctx.beginPath();
            ctx.arc(this.center, this.center, ringRadius, startAngle, endAngle);
            ctx.strokeStyle = zone.color;
            ctx.lineWidth = ringWidth;
            ctx.lineCap = 'round';
            ctx.stroke();
            
            // 글로우 효과
            ctx.save();
            ctx.shadowColor = zone.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(this.center, this.center, ringRadius, startAngle, endAngle);
            ctx.strokeStyle = zone.color;
            ctx.lineWidth = ringWidth;
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.restore();
        });
    }
    
    drawInnerCircle() {
        const ctx = this.ctx;
        
        // 글래스 원 - 배경
        ctx.beginPath();
        ctx.arc(this.center, this.center, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(28, 28, 30, 0.6)';
        ctx.fill();
        
        // 내부 그라데이션
        const innerGradient = ctx.createRadialGradient(
            this.center, this.center - this.radius * 0.3, this.radius * 0.2,
            this.center, this.center, this.radius
        );
        innerGradient.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        innerGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.beginPath();
        ctx.arc(this.center, this.center, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = innerGradient;
        ctx.fill();
        
        // 테두리 (글래스 효과)
        ctx.beginPath();
        ctx.arc(this.center, this.center, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
    
    drawTimeMarkers() {
        const ctx = this.ctx;
        
        // 24시간 마커
        for (let i = 0; i < 24; i++) {
            const angle = (i / 24 * Math.PI * 2) - Math.PI / 2;
            const isMainHour = i % 6 === 0;
            
            const outerR = this.radius - 8;
            const innerR = isMainHour ? this.radius - 20 : this.radius - 12;
            
            const x1 = this.center + Math.cos(angle) * outerR;
            const y1 = this.center + Math.sin(angle) * outerR;
            const x2 = this.center + Math.cos(angle) * innerR;
            const y2 = this.center + Math.sin(angle) * innerR;
            
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = isMainHour ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = isMainHour ? 2.5 : 1.5;
            ctx.lineCap = 'round';
            ctx.stroke();
        }
    }
    
    drawTimeLabels() {
        const ctx = this.ctx;
        const hours = [
            { value: 0, label: '0' },
            { value: 6, label: '6' },
            { value: 12, label: '12' },
            { value: 18, label: '18' }
        ];
        
        hours.forEach(h => {
            const angle = (h.value / 24 * Math.PI * 2) - Math.PI / 2;
            const distance = this.radius * 0.65;
            const x = this.center + Math.cos(angle) * distance;
            const y = this.center + Math.sin(angle) * distance;
            
            // 텍스트 배경 (글래스)
            ctx.beginPath();
            ctx.arc(x, y, 18, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.fill();
            
            // 텍스트
            ctx.save();
            ctx.font = `700 ${this.size * 0.065}px -apple-system, "SF Pro Display", sans-serif`;
            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(h.label, x, y);
            ctx.restore();
        });
    }
    
    drawClockHand() {
        const ctx = this.ctx;
        const now = new Date();
        const totalHours = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
        const angle = (totalHours / 24 * Math.PI * 2) - Math.PI / 2;
        
        const length = this.radius * 0.75;
        const endX = this.center + Math.cos(angle) * length;
        const endY = this.center + Math.sin(angle) * length;
        
        // 바늘 그림자
        ctx.save();
        ctx.shadowColor = 'rgba(255, 69, 58, 0.9)';
        ctx.shadowBlur = 20;
        
        // 바늘
        ctx.beginPath();
        ctx.moveTo(this.center, this.center);
        ctx.lineTo(endX, endY);
        
        const gradient = ctx.createLinearGradient(
            this.center, this.center,
            endX, endY
        );
        gradient.addColorStop(0, 'rgba(255, 69, 58, 0.8)');
        gradient.addColorStop(1, '#FF453A');
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
        
        // 바늘 끝 - 글로우
        ctx.save();
        ctx.shadowColor = '#FF453A';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(endX, endY, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#FF453A';
        ctx.fill();
        ctx.restore();
        
        // 바늘 끝 - 테두리
        ctx.beginPath();
        ctx.arc(endX, endY, 6, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    drawCenterDot() {
        const ctx = this.ctx;
        
        // 중앙 글로우
        ctx.save();
        ctx.shadowColor = '#FF453A';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(this.center, this.center, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#FF453A';
        ctx.fill();
        ctx.restore();
        
        // 중앙 점
        ctx.beginPath();
        ctx.arc(this.center, this.center, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#FF453A';
        ctx.fill();
        
        // 테두리
        ctx.beginPath();
        ctx.arc(this.center, this.center, 8, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        
        // 내부 하이라이트
        ctx.beginPath();
        ctx.arc(this.center, this.center - 2, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fill();
    }
    
    updateDaylightSaving(isDaylight) {
        this.isDaylightSaving = isDaylight;
        
        if (isDaylight) {
            this.timeZones = [
                { start: 16, end: 17, name: '유럽 개장', color: '#0A84FF', icon: '🇪🇺' },
                { start: 17, end: 21.5, name: '프리장', color: '#32D74B', icon: '🌅' },
                { start: 21.5, end: 22.5, name: '경제지표', color: '#FF9F0A', icon: '⚠️' },
                { start: 22.5, end: 24, name: '정규장 시작', color: '#30D158', icon: '📈' },
                { start: 0, end: 1, name: '정규장', color: '#30D158', icon: '📈' },
                { start: 1, end: 3, name: '버거타임', color: '#FFD60A', icon: '🍔' },
                { start: 3, end: 5, name: '파워아워', color: '#FF453A', icon: '🔥' },
                { start: 5, end: 16, name: '폐장', color: '#48484A', icon: '🌙' }
            ];
        } else {
            this.timeZones = [
                { start: 17, end: 18, name: '유럽 개장', color: '#0A84FF', icon: '🇪🇺' },
                { start: 18, end: 22.5, name: '프리장', color: '#32D74B', icon: '🌅' },
                { start: 22.5, end: 23.5, name: '경제지표', color: '#FF9F0A', icon: '⚠️' },
                { start: 23.5, end: 24, name: '정규장 시작', color: '#30D158', icon: '📈' },
                { start: 0, end: 2, name: '정규장', color: '#30D158', icon: '📈' },
                { start: 2, end: 4, name: '버거타임', color: '#FFD60A', icon: '🍔' },
                { start: 4, end: 6, name: '파워아워', color: '#FF453A', icon: '🔥' },
                { start: 6, end: 17, name: '폐장', color: '#48484A', icon: '🌙' }
            ];
        }
    }
    
    startAnimation() {
        const animate = () => {
            this.draw();
            requestAnimationFrame(animate);
        };
        animate();
    }
    
    resize() {
        this.init();
    }
}

window.HighResolutionClock = HighResolutionClock;
