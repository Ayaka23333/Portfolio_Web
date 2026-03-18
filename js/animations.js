// 元素进入视口时触发动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // 技能条动画
            if (entry.target.classList.contains('skill-card')) {
                const progressBar = entry.target.querySelector('.skill-progress');
                progressBar.style.width = progressBar.style.width;
            }
        }
    });
}, observerOptions);

// 观察所有需要动画的元素
document.querySelectorAll('.skill-card, .project-card, section').forEach(el => {
    observer.observe(el);
});

// 添加动画类到CSS
const style = document.createElement('style');
style.textContent = `
    .skill-card, .project-card, section {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);