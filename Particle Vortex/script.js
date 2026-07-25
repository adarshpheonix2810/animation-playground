document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('vortexCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 1000;
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.radius = Math.random() * 2 + 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.angle = Math.random() * Math.PI * 2;
            this.velocity = Math.random() * 0.2 + 0.1;
            this.distance = Math.random() * (canvas.width / 2 - 100) + 100;
        }

        update() {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            this.angle += this.velocity;

            this.x = centerX + Math.cos(this.angle) * this.distance;
            this.y = centerY + Math.sin(this.angle) * this.distance;

            if (this.distance > 50) {
                this.distance -= 0.1;
            } else {
                this.distance = Math.random() * (canvas.width / 2 - 100) + 100;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.closePath();
        }
    }

    function init() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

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

