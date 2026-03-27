# 🎲 Dice Game – Interactive Browser Game

A modern implementation of the classic **Dice Game**, built with **vanilla JavaScript**, HTML and CSS.  
This project demonstrates **clean DOM manipulation, state management, asset preloading, audio handling, and UI/UX enhancements** without relying on frameworks.

The goal was not only to recreate the game mechanics, but also to design a **complete user experience** including loading feedback, animations, audio effects, and responsive design.

---
## 🌐 Live Demo
https://franck-tk-dice-game.netlify.app

---

## 🚀 Live Features

- 🎲 **Classic Dice gameplay**
- 🔄 **Turn-based player system**
- 📊 **Dynamic score tracking**
- 🔊 **Sound effects for actions**
- 🎉 **Confetti animation on victory**
- ⏳ **Asset preloading with loading progress**
- 🧾 **Game rules modal**
- 📱 **Responsive design (mobile-friendly)**

---

## 🎮 Game Rules

The game is played by **two players in turns**.

1. A player rolls the dice as many times as they want.
2. Each roll adds its value to the **current round score**.
3. If the player rolls **1**, the round score is lost and the turn ends.
4. The player can press **Hold** to add the round score to their **global score**.
5. The first player to reach **100 points wins the game**.

---

## 🧠 Technical Highlights

This project focuses on **pure JavaScript architecture and UI interactions**.

### 1️⃣ Game State Management

The application maintains a central game state:

```js
let scores, currentScore, activePlayer, playing;

State transitions are handled through dedicated functions:

init() → reset game

switchPlayer() → toggle player

endGame() → trigger victory animation

2️⃣ DOM Manipulation

Efficient DOM selection and updates using querySelector.

Examples:

const score0El = document.querySelector('#score--0');
const player0El = document.querySelector('.player--0');

Dynamic UI updates:
. Current score updates
. Active player highlighting
. Winner styling
. Dice image switching

3️⃣ Asset Preloading System
A custom loading screen ensures images and sounds are fully loaded before gameplay begins.

Features:
- Animated spinner
- Progress bar
- Resource loading percentage
- Start button when ready

Implementation uses:

Promise.all()
async / await

Example:

await Promise.all(loadPromises);

This avoids runtime delays when assets are first used.

4️⃣ Audio Interaction Handling
Audio playback is encapsulated into reusable objects:

const rollDice = {
  sound: new Audio('dice.mp3'),
  initialisation() {},
  play() {}
};

Benefits:
- centralized sound management
- volume control
- replay support
- browser autoplay restriction handling

5️⃣ UX Enhancements
To improve player immersion:

🎲 Dice roll sound
🎸 Player switch sound
🎉 Victory celebration (confetti)
⏳ Loading feedback
🧾 Interactive rules modal
⌨️ Escape key support

6️⃣ Responsive Design
The interface adapts to mobile screens using CSS media queries:

@media (max-width: 860px)

Changes include:
. vertical player layout
. repositioned controls
. scaled typography
. optimized spacing

🧩 Project Structure
pig-game/
│
├── index.html
│
├── assets
│   ├── css
│   │   └── style.css
│   │
│   ├── js
│   │   └── script.js
│   │
│   ├── images
│   │   └── dice images
│   │
│   └── audios
│       └── game sound effects

⚙️ Technologies Used
- HTML5
- CSS3
- JavaScript (ES6+)
- Canvas Confetti Library

No frameworks or external JS libraries were used for the game logic.

📈 What This Project Demonstrates
This project highlights the following front-end engineering skills:

- DOM manipulation
- State-driven UI logic
- Event handling
- Asynchronous JavaScript
- Asset preloading strategies
- Audio management in browsers
- Responsive UI design
- UX-focused interaction design

🔧 Potential Improvements
. Future iterations could include:
. Multiplayer over WebSockets
. Score persistence with LocalStorage
. Game difficulty modes
. Animated dice physics
. Accessibility improvements (ARIA support)

👨‍💻 Author
Todjoum Kemegne Franck Junior
Front-end Web Developer (Html / Css/  JavaScript / Tailwind) & UI/UX Designer.
Currently building real-world projects focused on clean architecture, scalable web applications, and strong user experience.

📄 License
This project is open-source and available under the MIT License.
```

## ▶️ Getting Started

Follow these steps to run the project locally.

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/pig-game.git
```

### 2️⃣ Navigate to the project folder

```bash
cd pig-game
```

### 3️⃣ Open the project

Since this project is built with vanilla HTML, CSS and JavaScript, no installation or build tools are required.

You can simply open the index.html file in your browser.

Example:

```bash
open index.html
```
or double-click the file.

### 💻 Alternative: Run with a local development server

For a better development experience, you can run a local server.

#### Using VS Code Live Server
1. Install the Live Server extension in VS Code
2. Right click on index.html
3. Click Open with Live Server

The game will open in your browser.

#### 🎮 How to Play
1. Click Start once the loading screen completes.
2. Click Roll Dice to roll the dice.
3. Each roll adds to your current round score.
4. If you roll a 1, you lose the round score and the turn switches. 
5. Click Hold to add the round score to your total score.
6. The first player to reach 100 points wins the game.

🧪 Testing the Game

You can quickly test the game logic by:
. rolling dice multiple times
. forcing a player switch by rolling 1
. using Hold to accumulate points
. reaching 100 points to trigger the victory animation

Victory triggers:
🎉 confetti animation
🔊 victory sound
🏆 winner UI state
