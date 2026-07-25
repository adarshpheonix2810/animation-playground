document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    let spiralAngle = 0;

    class Particle {
        constructor(x, y) {
            this.x = canvas.width / 2;
            this.y = canvas.height / 2;
            this.size = 3;
            this.targetX = x;
            this.targetY = y;
            this.speed = Math.random() * 0.5 + 0.5;
            this.angle = Math.random() * Math.PI * 2;
            this.radius = Math.random() * 100;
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
            if (spiralAngle < Math.PI * 4) {
                this.x = canvas.width / 2 + Math.cos(this.angle) * this.radius;
                this.y = canvas.height / 2 + Math.sin(this.angle) * this.radius;
                this.angle += this.speed * 0.05;
                this.radius += this.speed * 0.5;
            } else {
                let dx = this.targetX - this.x;
                let dy = this.targetY - this.y;
                this.x += dx * 0.1;
                this.y += dy * 0.1;
            }

            this.draw();
        }
    }

    function init() {
        particles.length = 0;
        spiralAngle = 0;
        const text = 'SPIRAL';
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
        spiralAngle += 0.05;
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

