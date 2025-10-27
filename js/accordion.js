// ========================================
// Accordion UI for Time Zone Cards
// ========================================

class AccordionManager {
    constructor() {
        this.accordionCards = document.querySelectorAll('.accordion-card');
        this.init();
    }
    
    init() {
        this.accordionCards.forEach(card => {
            const header = card.querySelector('.accordion-header');
            
            header.addEventListener('click', () => {
                this.toggleAccordion(card);
            });
        });
    }
    
    toggleAccordion(card) {
        const isActive = card.classList.contains('active');
        
        if (isActive) {
            // 닫기
            this.closeAccordion(card);
        } else {
            // 다른 카드들 모두 닫기 (선택사항 - 한 번에 하나만 열리게)
            // this.closeAllAccordions();
            
            // 열기
            this.openAccordion(card);
        }
    }
    
    openAccordion(card) {
        card.classList.add('active');
        
        // 부드러운 스크롤 애니메이션
        setTimeout(() => {
            const content = card.querySelector('.accordion-content');
            if (content.scrollHeight > window.innerHeight * 0.6) {
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 100);
        
        // 햅틱 피드백 (지원하는 경우)
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    }
    
    closeAccordion(card) {
        card.classList.remove('active');
    }
    
    closeAllAccordions() {
        this.accordionCards.forEach(card => {
            this.closeAccordion(card);
        });
    }
    
    // 특정 시간대 카드 열기
    openZone(zoneName) {
        const card = document.querySelector(`[data-zone="${zoneName}"]`);
        if (card) {
            this.closeAllAccordions();
            this.openAccordion(card);
            
            // 스크롤하여 해당 카드로 이동
            setTimeout(() => {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    }
}

// Export for use in main.js
window.AccordionManager = AccordionManager;
