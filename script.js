class Ball {
    constructor() {
        this.element = document.getElementById('ball');
        this.x = Math.random() * (window.innerWidth - 50);
        this.y = Math.random() * (window.innerHeight - 50);
        this.vx = (Math.random() - 0.5) * 10;
        this.vy = (Math.random() - 0.5) * 10;
        this.gravity = 0.5;
        this.bounce = 0.8;
        this.isActive = false;

        this.updatePosition();
    }

    updatePosition() {
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
    }

    animate() {
        if (!this.isActive) return;

        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;

        if (this.x <= 0 || this.x >= window.innerWidth - 50) {
            this.vx *= -this.bounce;
            this.x = Math.max(0, Math.min(window.innerWidth - 50, this.x));
        }

        if (this.y <= 0 || this.y >= window.innerHeight - 50) {
            this.vy *= -this.bounce;
            this.y = Math.max(0, Math.min(window.innerHeight - 50, this.y));

            if (this.y >= window.innerHeight - 50 && Math.abs(this.vy) < 2) {
                this.vy = 0;
                this.vx *= 0.95;
            }
        }

        this.updatePosition();

        if (Math.abs(this.vx) < 0.1 && Math.abs(this.vy) < 0.1 && this.y >= window.innerHeight - 55) {
            this.stop();
        } else {
            requestAnimationFrame(() => this.animate());
        }
    }

    launch() {
        this.x = Math.random() * (window.innerWidth - 50);
        this.y = 50;
        this.vx = (Math.random() - 0.5) * 15;
        this.vy = Math.random() * -10 - 5;
        this.isActive = true;
        this.element.style.display = 'block';
        this.animate();
    }

    stop() {
        this.isActive = false;
        setTimeout(() => {
            this.element.style.display = 'none';
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const ball = new Ball();
    const button = document.getElementById('ballButton');

    button.addEventListener('click', function() {
        ball.launch();
        button.textContent = 'Launch Another Ball! 🏀';
    });

    window.addEventListener('resize', function() {
        if (ball.isActive) {
            ball.x = Math.min(ball.x, window.innerWidth - 50);
            ball.y = Math.min(ball.y, window.innerHeight - 50);
            ball.updatePosition();
        }
    });
});