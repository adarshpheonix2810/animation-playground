document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('rippleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ripples = [];

    class Ripple {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.radius = 0;
            this.maxRadius = Math.max(canvas.width, canvas.height) * 0.4;
            this.speed = 5;
            this.opacity = 1;
        }

        draw() {
            ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.stroke();
        }

        update() {
            this.radius += this.speed;
            this.opacity -= 0.01;
        }

        isFinished() {
            return this.opacity <= 0;
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(0, 119, 190, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ripples.forEach((ripple, index) => {
            ripple.update();
            ripple.draw();
            if (ripple.isFinished()) {
                ripples.splice(index, 1);
            }
        });

        requestAnimationFrame(animate);
    }

    canvas.addEventListener('click', (e) => {
        ripples.push(new Ripple(e.clientX, e.clientY));
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    animate();
});

