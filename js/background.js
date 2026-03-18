const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// 获取主题颜色（跟随CSS变量）
function getThemeColors() {
    const isDark = document.body.classList.contains('dark-theme');
    return {
        ball: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(30, 30, 30, 0.7)',
        ballShadow: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(30, 30, 30, 0.4)',
        gridLine: isDark ? 'rgba(202, 200, 200, 0.15)' : 'rgba(100, 100, 100, 0.12)',
        orbit: isDark ? 'rgba(200, 200, 200, 0.3)' : 'rgba(37, 35, 35, 0.2)',
        connectLine: isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(50, 50, 50, 0.35)'
    };
}
//背景轨道小球
class OrbitingBall {
    /**
     * 构造函数：创建小球时初始化所有属性
     * @param {number} orbitRadius - 轨道半径（小球离中心的距离）
     * @param {number} angle - 初始角度（决定小球初始位置）
     * @param {number} speed - 公转速度（正负代表方向）
     * @param {number} radius - 小球自身的大小（半径）
     * @param {number} centerX - 小球的中心x坐标（默认窗口中心）
     * @param {number} centerY - 小球的中心y坐标（默认窗口中心）
     */
    constructor(orbitRadius, angle, speed, radius) {
        this.orbitRadius = orbitRadius;
        this.angle = angle;
        this.speed = speed;
        this.radius = radius;
        this.centerX = width / 2;
        this.centerY = height / 2;
    }

    update() {
        this.angle += this.speed;
        //画布为圆的中心
        this.centerX = width / 2;
        this.centerY = height / 2;
        //根据角度 + 轨道半径，算出当前坐标 (x, y)
        this.x = this.centerX + Math.cos(this.angle) * this.orbitRadius;
        this.y = this.centerY + Math.sin(this.angle) * this.orbitRadius;
    }

    draw(ctx) {
        const colors = getThemeColors();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = colors.ball;
        ctx.fill();
        ctx.shadowBlur = 10;
        ctx.shadowColor = colors.ballShadow;
        ctx.closePath();
        ctx.shadowBlur = 0;
    }
}

// 背景圆线
function drawBackgroundLines() {
    const colors = getThemeColors();
    ctx.strokeStyle = colors.gridLine;
    ctx.lineWidth = 1;//网格线宽
    
    const gridSize = 100    ;
    ctx.beginPath();
    //背景竖线
    for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
    }
    //背景横线
    for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
    }
    ctx.stroke();
    //绘制小球的轨道
    ctx.strokeStyle = colors.orbit;
    ctx.beginPath();
    for (let i = 0; i < balls.length; i++) {
        //移动画笔到圆轨道的右侧
        ctx.moveTo(width / 2 + balls[i].orbitRadius, height / 2);
        //arc参数为（圆心x，圆心y，半径，起始弧度，终止弧度）
        ctx.arc(width / 2, height / 2, balls[i].orbitRadius, 0, Math.PI * 2);
    }
    ctx.stroke();
}

const balls = [];
const numOrbits = 6;
for (let i = 0; i < numOrbits; i++) {
    const orbitRadius = 150 + i * 80;
    const numBalls = Math.floor(Math.random() * 3) + 1;
    
    for (let j = 0; j < numBalls; j++) {
        //平均+随机分配角度给每个小球
        const angle = (Math.PI * 2 / numBalls) * j + Math.random();
        //随机分配正负速度给每个小球
        const speed = (Math.random() > 0.5 ? 1 : -1) * (0.001 + Math.random() * 0.003);
        //小球3~7半径
        const radius = 3 + Math.random() * 4;
        balls.push(new OrbitingBall(orbitRadius, angle, speed, radius));
    }
}
//每帧动画
function animate() {
    //每帧都实时清空画布
    ctx.clearRect(0, 0, width, height);
    drawBackgroundLines();

    balls.forEach(ball => {
        ball.update();//更新小球位置信息
        ball.draw(ctx);//绘制小球
    });

    const colors = getThemeColors();//获取主题色
    ctx.strokeStyle = colors.connectLine;
    ctx.lineWidth = 1;
    for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
            const dx = balls[i].x - balls[j].x;
            const dy = balls[i].y - balls[j].y;
            //计算小球之间的距离
            const dist = Math.sqrt(dx * dx + dy * dy);
            //小于150的小球之间连线
            if (dist < 150) {
                ctx.beginPath();
                ctx.moveTo(balls[i].x, balls[i].y);
                ctx.lineTo(balls[j].x, balls[j].y);
                ctx.stroke();
            }
        }
    }
    //向浏览器请求下一帧动画
    requestAnimationFrame(animate);
}

animate();