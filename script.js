// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 项目已加载完成！');
    
    // 获取按钮元素
    const clickBtn = document.getElementById('clickBtn');
    let clickCount = 0;
    
    // 按钮点击事件
    clickBtn.addEventListener('click', function(event) {
        clickCount++;
        
        // 创建点击效果
        createClickEffect(event);
        
        // 根据点击次数显示不同消息
        const messages = [
            '🎉 太棒了！你点击了按钮！',
            '✨ 再来一次！',
            '🌟 你真厉害！',
            '🎊 继续点击探索更多！',
            '🚀 你已经是点击大师了！',
            '💫 无限可能等着你！'
        ];
        
        const messageIndex = (clickCount - 1) % messages.length;
        showMessage(messages[messageIndex]);
        
        // 按钮文字变化
        if (clickCount === 1) {
            clickBtn.textContent = '再点一次！';
        } else if (clickCount === 5) {
            clickBtn.textContent = '你真棒！';
        } else if (clickCount === 10) {
            clickBtn.textContent = '点击大师！';
            clickBtn.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a24)';
        }
    });
    
    // 平滑滚动导航
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 添加滚动效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
    
    // 添加鼠标跟随效果（仅桌面端）
    if (!('ontouchstart' in window)) {
        document.addEventListener('mousemove', function(e) {
            createMouseTrail(e);
        });
    }
});

// 显示消息函数
function showMessage(text) {
    // 移除之前的消息
    const existingMessage = document.querySelector('.message-popup');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // 创建新消息
    const message = document.createElement('div');
    message.className = 'message-popup';
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 0.8rem 1.5rem;
        border-radius: 50px;
        font-size: 1rem;
        font-weight: bold;
        z-index: 10000;
        max-width: 90vw;
        text-align: center;
        white-space: nowrap;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: messagePopup 2s ease-out forwards;
    `;
    
    document.body.appendChild(message);
    
    // 2秒后移除消息
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 2000);
}

// 点击效果函数
function createClickEffect(event) {
    const effect = document.createElement('div');
    effect.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, #667eea, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${event.clientX - 10}px;
        top: ${event.clientY - 10}px;
        animation: clickEffect 0.6s ease-out forwards;
    `;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        effect.remove();
    }, 600);
}

// 鼠标跟随效果
function createMouseTrail(event) {
    if (Math.random() > 0.9) { // 降低频率
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(102, 126, 234, 0.6);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            left: ${event.clientX}px;
            top: ${event.clientY}px;
            animation: trailFade 1s ease-out forwards;
        `;
        
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 1000);
    }
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes messagePopup {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes clickEffect {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes trailFade {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(style);

// 欢迎消息
setTimeout(() => {
    showMessage('🎉 欢迎来到你的第一个项目！');
}, 1000);