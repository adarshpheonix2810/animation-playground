document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('bouncingCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const balls = [];
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];

    class Ball {
        constructor(x, y, radius) {
            this.x = x;
            this.y = y;
            this.radius = radius;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.dx = (Math.random() - 0.5) * 4;
            this.dy = (Math.random() - 0.5) * 4;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.closePath();
        }

        update() {
            if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
                this.dx = -this.dx;
            }
            if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
                this.dy = -this.dy;
            }

            this.x += this.dx;
            this.y += this.dy;

            this.checkCollision();
            this.draw();
        }

        checkCollision() {
            for (let i = 0; i < balls.length; i++) {
                if (this === balls[i]) continue;
                const dx = this.x - balls[i].x;
                const dy = this.y - balls[i].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.radius + balls[i].radius) {
                    const angle = Math.atan2(dy, dx);
                    const sin = Math.sin(angle);
                    const cos = Math.cos(angle);

                    const x1 = 0;
                    const y1 = 0;
                    const x2 = dx * cos + dy * sin;
                    const y2 = dy * cos - dx * sin;

                    const vx1 = this.dx * cos + this.dy * sin;
                    const vy1 = this.dy * cos - this.dx * sin;
                    const vx2 = balls[i].dx * cos + balls[i].dy * sin;
                    const vy2 = balls[i].dy * cos - balls[i].dx * sin;

                    const finalVx1 = ((this.radius - balls[i].radius) * vx1 + (balls[i].radius + this.radius) * vx2) / (this.radius + balls[i].radius);
                    const finalVx2 = ((this.radius + balls[i].radius) * vx1 + (balls[i].radius - this.radius) * vx2) / (this.radius + balls[i].radius);
                    const finalVy1 = vy1;
                    const finalVy2 = vy2;

                    const finalX1 = x1 * cos - y1 * sin;
                    const finalY1 = y1 * cos + x1 * sin;
                    const finalX2 = x2 * cos - y2 * sin;
                    const finalY2 = y2 * cos + x2 * sin;

                    balls[i].x = this.x + finalX2;
                    balls[i].y = this.y + finalY2;

                    this.x = this.x + finalX1;
                    this.y = this.y + finalY1;

                    this.dx = finalVx1 * cos - finalVy1 * sin;
                    this.dy = finalVy1 * cos + finalVx1 * sin;
                    balls[i].dx = finalVx2 * cos - finalVy2 * sin;
                    balls[i].dy = finalVy2 * cos + finalVx2 * sin;
                }
            }
        }
    }

    function init() {
        for (let i = 0; i < 20; i++) {
            const radius = Math.random() * 20 + 10;
            const x = Math.random() * (canvas.width - radius * 2) + radius;
            const y = Math.random() * (canvas.height - radius * 2) + radius;
            balls.push(new Ball(x, y, radius));
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        balls.forEach(ball => ball.update());
        requestAnimationFrame(animate);
    }

    init();
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
});

