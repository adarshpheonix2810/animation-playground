document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gravityCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
    const gravity = 0.5;
    const friction = 0.99;

    class Particle {
        constructor(x, y, radius) {
            this.x = x;
            this.y = y;
            this.radius = radius;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.velocity = {
                x: (Math.random() - 0.5) * 5,
                y: Math.random() * 2
            };
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.closePath();
        }

        update() {
            if (this.y + this.radius + this.velocity.y > canvas.height) {
                this.velocity.y = -this.velocity.y * friction;
            } else {
                this.velocity.y += gravity;
            }

            if (this.x + this.radius + this.velocity.x > canvas.width || this.x - this.radius <= 0) {
                this.velocity.x = -this.velocity.x * friction;
            }

            this.x += this.velocity.x;
            this.y += this.velocity.y;

            this.draw();
        }
    }

    function init() {
        for (let i = 0; i < 100; i++) {
            const radius = Math.random() * 20 + 5;
            const x = Math.random() * (canvas.width - radius * 2) + radius;
            const y = Math.random() * (canvas.height - radius * 2) + radius;
            particles.push(new Particle(x, y, radius));
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => particle.update());
        requestAnimationFrame(animate);
    }

    init();
    animate();

    canvas.addEventListener('click', (e) => {
        const radius = Math.random() * 20 + 5;
        particles.push(new Particle(e.clientX, e.clientY, radius));
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
});

