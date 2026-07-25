document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fireworks = [];
    const particles = [];

    class Firework {
        constructor(x, y, targetX, targetY) {
            this.x = x;
            this.y = y;
            this.targetX = targetX;
            this.targetY = targetY;
            this.speed = 2;
            this.angle = Math.atan2(targetY - y, targetX - x);
            this.velocity = {
                x: Math.cos(this.angle) * this.speed,
                y: Math.sin(this.angle) * this.speed
            };
            this.hue = Math.random() * 360;
            this.brightness = 0;
        }

        update() {
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.brightness = Math.min(this.brightness + 2, 100);
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = `hsl(${this.hue}, 100%, ${this.brightness}%)`;
            ctx.fill();
        }

        explode() {
            for (let i = 0; i < 100; i++) {
                particles.push(new Particle(this.x, this.y, this.hue));
            }
        }
    }

    class Particle {
        constructor(x, y, hue) {
            this.x = x;
            this.y = y;
            this.hue = hue;
            this.brightness = 100;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.005;
            this.velocity = {
                x: Math.random() * 3 - 1.5,
                y: Math.random() * 3 - 1.5
            };
        }

        update() {
            this.velocity.y += 0.05;
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.alpha -= this.decay;
            this.brightness = Math.max(this.brightness - 1, 0);
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${this.alpha})`;
            ctx.fill();
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        fireworks.forEach((firework, index) => {
            firework.update();
            firework.draw();

            if (Math.abs(firework.x - firework.targetX) < 5 && Math.abs(firework.y - firework.targetY) < 5) {
                firework.explode();
                fireworks.splice(index, 1);
            }
        });

        particles.forEach((particle, index) => {
            particle.update();
            particle.draw();

            if (particle.alpha <= 0) {
                particles.splice(index, 1);
            }
        });

        requestAnimationFrame(animate);
    }

    canvas.addEventListener('click', (e) => {
        fireworks.push(new Firework(canvas.width / 2, canvas.height, e.clientX, e.clientY));
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    animate();
});

