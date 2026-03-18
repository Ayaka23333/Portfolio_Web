// 点击链接时的平滑滚动 (排除页面跳转的链接)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// 页面跳转加载动画
const aboutLink = document.getElementById('about-link');
const loader = document.getElementById('page-transition-loader');

if (aboutLink && loader) {
    aboutLink.addEventListener('click', (e) => {
        e.preventDefault(); // 阻止立即跳转
        const targetUrl = aboutLink.getAttribute('href');
        
        // 显示加载动画
        loader.classList.add('active');
        
        // 延迟跳转以播放动画
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 500); // 500ms后跳转
    });
}

// 处理浏览器后退时的缓存状态
window.addEventListener('pageshow', (event) => {
    if (event.persisted && loader) {
        loader.classList.remove('active');
    }
});

