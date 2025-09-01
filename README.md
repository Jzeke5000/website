# Button Game - Modular Version

A fun interactive web game where you need to keep pressing a button to prevent a celebration from happening!

## Features

- **Timer System**: 60-second countdown that resets when you click the button
- **Visual Effects**: 
  - Animated gradient background
  - Mirror effect (press 'F')
  - Fullscreen button (press 'J')
  - Confetti celebration when timer runs out
- **Responsive Design**: Works on different screen sizes

## File Structure

```
├── Index.html          # Main HTML file
├── styles.css          # All CSS styles
├── js/
│   ├── timer.js        # Timer functionality
│   ├── confetti.js     # Confetti and celebration effects
│   ├── inputHandler.js # Keyboard and button input handling
│   ├── game.js         # Main game logic
│   └── main.js         # Entry point
└── README.md           # This file
```

## How to Use

1. Open `Index.html` in a web browser
2. The timer will start counting down from 60 seconds
3. Click the button to reset the timer
4. Use keyboard shortcuts:
   - Press 'F' to mirror the screen
   - Press 'J' to make the button fullscreen
5. If you don't click the button for 60 seconds, confetti will appear!

## Code Architecture

### Classes

- **GameTimer**: Manages the countdown timer and display
- **ConfettiManager**: Handles confetti creation and celebration messages
- **InputHandler**: Processes keyboard and mouse input
- **ButtonGame**: Main game controller that coordinates all components

### Benefits of Modular Structure

- **Separation of Concerns**: Each file has a specific responsibility
- **Maintainability**: Easy to modify individual features
- **Reusability**: Components can be reused in other projects
- **Testability**: Each module can be tested independently
- **Scalability**: Easy to add new features

## Browser Compatibility

Works in all modern browsers that support:
- ES6 Classes
- CSS Animations
- Flexbox
- CSS Gradients

## Future Enhancements

- Add sound effects
- Save high scores
- Multiple difficulty levels
- More visual effects
- Mobile touch support
