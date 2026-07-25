document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('starfieldCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    const starCount = 1000;

    class Star {
        constructor() {
            this.x = Math.random() * canvas.width - canvas.width / 2;
            this.y = Math.random() * canvas.height - canvas.height / 2;
            this.z = Math.random() * canvas.width;
        }

        update() {
            this.z -= 5;
            if (this.z <= 0) {
                this.z = canvas.width;
            }
        }

        draw() {
            const x = this.x / (this.z / canvas.width) + canvas.width / 2;
            const y = this.y / (this.z / canvas.width) + canvas.height / 2;
            const size = (1 - this.z / canvas.width) * 3;

            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createStars() {
        for (let i = 0; i < starCount; i++) {
            stars.push(new Star());
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        stars.forEach(star => {
            star.update();
            star.draw();
        });

        requestAnimationFrame(animate);
    }

    createStars();
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        stars.length = 0;
        createStars();
    });
});

