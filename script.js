// スムーズスクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// スクロールアニメーション
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// アニメーション対象の要素を監視
const animateElements = document.querySelectorAll(
    '.check-item, .solution-card, .case-card, .feature-card, .gift-card, .faq-item'
);

animateElements.forEach(el => observer.observe(el));

// FAQ アコーディオン機能
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const answer = question.nextElementSibling;
        
        // 他のFAQを閉じる
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            }
        });
        
        // クリックされたFAQを開閉
        item.classList.toggle('active');
        
        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = null;
        }
    });
});

// FAQの初期状態（閉じた状態）
document.querySelectorAll('.faq-answer').forEach(answer => {
    answer.style.maxHeight = '0';
    answer.style.overflow = 'hidden';
    answer.style.transition = 'max-height 0.3s ease';
});

// 最初のFAQを開いた状態にする
const firstFAQ = document.querySelector('.faq-item');
if (firstFAQ) {
    firstFAQ.classList.add('active');
    const firstAnswer = firstFAQ.querySelector('.faq-answer');
    firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
}

// CTAボタンクリック時のイベント追跡（Google Analytics用）
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', (e) => {
        // Google Analytics が設定されている場合
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                'event_category': 'CTA',
                'event_label': 'LINE Registration',
                'value': 1
            });
        }
        
        // Facebook Pixel が設定されている場合
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }
        
        console.log('CTA Button Clicked');
    });
});

// ページ読み込み時のアニメーション
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// スクロール位置によるヘッダーの表示/非表示（将来的な拡張用）
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // スクロール方向の検知
    if (currentScroll > lastScroll && currentScroll > 100) {
        // 下にスクロール
        document.body.classList.add('scroll-down');
        document.body.classList.remove('scroll-up');
    } else {
        // 上にスクロール
        document.body.classList.remove('scroll-down');
        document.body.classList.add('scroll-up');
    }
    
    lastScroll = currentScroll;
});

// モバイルでのタッチイベント最適化
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// パフォーマンス最適化：画像の遅延読み込み
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// チェックリストのアニメーション遅延
document.querySelectorAll('.check-item').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
});

// カードのホバーエフェクト強化（デスクトップのみ）
if (window.innerWidth > 768) {
    document.querySelectorAll('.solution-card, .case-card, .feature-card, .gift-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// フォーム送信のバリデーション（将来的な拡張用）
function validateForm(formData) {
    // バリデーションロジック
    return true;
}

// ローディング状態の管理
function showLoading() {
    document.body.classList.add('loading');
}

function hideLoading() {
    document.body.classList.remove('loading');
}

// エラーハンドリング
window.addEventListener('error', (e) => {
    console.error('Page Error:', e.message);
});

// コンソールメッセージ（開発者向け）
console.log('%c🎯 経営者のための統合コーチング LP', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%c✅ ページが正常に読み込まれました', 'color: #10b981; font-size: 14px;');
console.log('%c📊 アナリティクス準備完了', 'color: #f59e0b; font-size: 14px;');
