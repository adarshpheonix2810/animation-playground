document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const gravity = 0.5;
    const friction = 0.99;

    class Particle {
        constructor(x, y) {
            this.x = Math.random() * canvas.width;
            this.y = 0;
            this.size = 3;
            this.targetX = x;
            this.targetY = y;
            this.velocity = {
                x: (Math.random() - 0.5) * 5,
                y: Math.random() * 5
            };
            this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }

        update() {
            this.velocity.y += gravity;
            this.velocity.x *= friction;
            this.velocity.y *= friction;

            if (Math.abs(this.x - this.targetX) < 5 && Math.abs(this.y - this.targetY) < 5) {
                this.x = this.targetX;
                this.y = this.targetY;
            } else {
                this.x += (this.targetX - this.x) * 0.05;
                this.y += (this.targetY - this.y) * 0.05;
            }

            this.x += this.velocity.x;
            this.y += this.velocity.y;

            if (this.y + this.size > canvas.height) {
                this.y = canvas.height - this.size;
                this.velocity.y *= -0.5;
            }

            this.draw();
        }
    }

    function init() {
        particles.length = 0;
        const text = 'GRAVITY';
        ctx.font = '150px Arial';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);

        for (let y = 0; y < textCoordinates.height; y += 5) {
            for (let x = 0; x < textCoordinates.width; x += 5) {
                if (textCoordinates.data[(y * 4 * textCoordinates.width) + (x * 4) + 3] > 128) {
                    particles.push(new Particle(x, y));
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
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

