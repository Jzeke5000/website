class GameTimer {
    constructor(duration = 60) {
        this.duration = duration;
        this.timeLeft = duration;
        this.buttonTimer = null;
        this.countdownTimer = null;
        this.lastButtonPress = Date.now();
        this.onTimeUp = null;
    }

    start() {
        this.timeLeft = this.duration;
        this.updateDisplay();
        
        this.countdownTimer = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            
            if (this.timeLeft <= 0) {
                this.stop();
                if (this.onTimeUp) {
                    this.onTimeUp();
                }
            }
        }, 1000);
        
        this.buttonTimer = setTimeout(() => {
            this.stop();
            if (this.onTimeUp) {
                this.onTimeUp();
            }
        }, this.duration * 1000);
    }

    reset() {
        this.stop();
        this.start();
        this.lastButtonPress = Date.now();
    }

    stop() {
        if (this.buttonTimer) {
            clearTimeout(this.buttonTimer);
            this.buttonTimer = null;
        }
        if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
        }
    }

    updateDisplay() {
        const timerDisplay = document.getElementById('timerDisplay');
        if (timerDisplay) {
            timerDisplay.textContent = this.timeLeft;
        }
    }

    hide() {
        const timerDisplay = document.getElementById('timerDisplay');
        if (timerDisplay) {
            timerDisplay.style.display = 'none';
        }
    }

    show() {
        const timerDisplay = document.getElementById('timerDisplay');
        if (timerDisplay) {
            timerDisplay.style.display = 'block';
        }
    }
}
