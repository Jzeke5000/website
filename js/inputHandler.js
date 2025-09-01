class InputHandler {
    constructor(game) {
        this.game = game;
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Keyboard events
        document.addEventListener('keydown', (event) => {
            this.handleKeyPress(event);
        });

        // Button click events
        const button = document.getElementById('myButton');
        if (button) {
            button.addEventListener('click', () => {
                this.handleButtonClick();
            });
        }
    }

    handleKeyPress(event) {
        const key = event.key.toLowerCase();
        
        switch (key) {
            case 'f':
                this.game.toggleMirror();
                break;
            case 'j':
                this.game.toggleFullscreenButton();
                break;
            default:
                // Handle other keys if needed
                break;
        }
    }

    handleButtonClick() {
        this.game.resetTimer();
        alert('do not press the button');
    }
}
