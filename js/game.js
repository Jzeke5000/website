class ButtonGame {
    constructor() {
        this.timer = new GameTimer(60);
        this.confettiManager = new ConfettiManager();
        this.inputHandler = new InputHandler(this);
        
        this.initialize();
    }

    initialize() {
        // Set up timer callback
        this.timer.onTimeUp = () => {
            this.celebrate();
        };

        // Start the game
        this.timer.start();
    }

    resetTimer() {
        this.timer.reset();
    }

    toggleMirror() {
        document.body.classList.toggle('mirrored');
    }

    toggleFullscreenButton() {
        const button = document.getElementById('myButton');
        if (button) {
            button.classList.toggle('fullscreen-button');
        }
    }

    celebrate() {
        this.confettiManager.celebrate();
        this.timer.hide();
    }

    // Public methods for external access
    getTimeLeft() {
        return this.timer.timeLeft;
    }

    isMirrored() {
        return document.body.classList.contains('mirrored');
    }

    isButtonFullscreen() {
        const button = document.getElementById('myButton');
        return button && button.classList.contains('fullscreen-button');
    }
}
