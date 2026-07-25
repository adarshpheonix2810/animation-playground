document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    let currentText = 'HELLO';
    let targetText = 'WORLD';
    let morphing = false;
    let morphProgress = 0;

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = 3;
            this.baseX = this.x;
            this.baseY = this.y;
            this.targetX = x;
            this.targetY = y;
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
            this.x += (this.targetX - this.x) * 0.1;
            this.y += (this.targetY - this.y) * 0.1;
            this.draw();
        }
    }

    function init() {
        particles.length = 0;
        createTextParticles(currentText);
    }

    function createTextParticles(text) {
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

    function updateParticleTargets(text) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = '150px Arial';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let particleIndex = 0;

        for (let y = 0; y < textCoordinates.height; y += 5) {
            for (let x = 0; x < textCoordinates.width; x += 5) {
                if (textCoordinates.data[(y * 4 * textCoordinates.width) + (x * 4) + 3] > 128) {
                    if (particleIndex < particles.length) {
                        particles[particleIndex].targetX = x;
                        particles[particleIndex].targetY = y;
                        particleIndex++;
                    } else {
                        particles.push(new Particle(x, y));
                    }
                }
            }
        }

        // Remove excess particles
        particles.splice(particleIndex);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
        });

        if (morphing) {
            morphProgress += 0.02;
            if (morphProgress >= 1) {
                morphing = false;
                morphProgress = 0;
                currentText = targetText;
                [currentText, targetText] = [targetText, currentText];
            }
        }

        requestAnimationFrame(animate);
    }

    init();
    animate();

    canvas.addEventListener('click', () => {
        if (!morphing) {
            morphing = true;
            updateParticleTargets(targetText);
        }
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
});

