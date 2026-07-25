document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    let swarmCenter = { x: canvas.width / 2, y: canvas.height / 2 };
    let swarmMode = true;

    class Particle {
        constructor(x, y) {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = 3;
            this.targetX = x;
            this.targetY = y;
            this.speed = Math.random() * 2 + 1;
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
            if (swarmMode) {
                let dx = swarmCenter.x - this.x;
                let dy = swarmCenter.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance > 100) {
                    this.x += (dx / distance) * this.speed;
                    this.y += (dy / distance) * this.speed;
                } else {
                    this.x += (Math.random() - 0.5) * this.speed;
                    this.y += (Math.random() - 0.5) * this.speed;
                }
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
        swarmMode = true;
        const text = 'SWARM';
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
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
        });
        requestAnimationFrame(animate);
    }

    init();
    animate();

    canvas.addEventListener('mousemove', (e) => {
        swarmCenter.x = e.x;
        swarmCenter.y = e.y;
    });

    canvas.addEventListener('click', () => {
        swarmMode = !swarmMode;
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
});

