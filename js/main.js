// Main entry point for the Button Game
let game;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the game
    game = new ButtonGame();
    
    console.log('Button Game initialized!');
    console.log('Controls:');
    console.log('- Press F to mirror the screen');
    console.log('- Press J to make button fullscreen');
    console.log('- Click the button to reset timer');
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ButtonGame, GameTimer, ConfettiManager, InputHandler };
}
