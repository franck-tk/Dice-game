'use strict';

const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.querySelector('#score--1');
const current0El = document.querySelector('#current--0');
const current1El = document.querySelector('#current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

const btnDescription = document.querySelector('#btn-description');
const description = document.querySelector('.description');
const overlayModal = document.querySelector('.overlay-modal');

// Loading audio files
const startAudio = {
  sound: new Audio('assets/audios/freesound_community-game-start-6104.mp3'),

  initialisation() {
    this.sound.volume = 0.8;
    this.sound.loop = false;
  },

  play() {
    this.sound.currentTime = 0;

    this.sound.play().catch(error => {
      console.warn(
        "L'audio n'a pas pu démarrer (interaction requise) :",
        error,
      );
    });
  },
};

const rollDice = {
  sound: new Audio('assets/audios/u_qpfzpydtro-dice-142528.mp3'),

  initialisation() {
    this.sound.volume = 0.8;
    this.sound.loop = false;
  },

  play() {
    this.sound.currentTime = 0;

    this.sound.play().catch(error => {
      console.warn(
        "L'audio n'a pas pu démarrer (interaction requise) :",
        error,
      );
    });
  },
};

const changePlayer = {
  sound: new Audio('assets/audios/sergequadrado-lucky-guitar-sound-379745.mp3'),

  initialisation() {
    this.sound.volume = 1;
    this.sound.loop = false;
  },

  play() {
    this.sound.currentTime = 0;

    this.sound.play().catch(error => {
      console.warn(
        "L'audio n'a pas pu démarrer (interaction requise) :",
        error,
      );
    });
  },
};

const victoryAudio = {
  sound: new Audio('assets/audios/freesound_community-goodresult-82807.mp3'),

  initialisation() {
    this.sound.volume = 0.8;
    this.sound.loop = false;
  },

  play() {
    this.sound.currentTime = 0;

    this.sound.play().catch(error => {
      console.warn(
        "L'audio n'a pas pu démarrer (interaction requise) :",
        error,
      );
    });
  },
};

// STARTING CONDITION
let scores, currentScore, activePlayer, playing, confettiTimer;

const init = function () {
  startAudio.play();

  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;
  diceEl.classList.add('hidden');
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');

  clearInterval(confettiTimer);
};

const switchPlayer = function () {
  document.querySelector(`#current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');

  btnRoll.disabled = true;
  btnHold.disabled = true;

  setTimeout(() => {
    btnRoll.disabled = false;
    btnHold.disabled = false;
  }, 1000);

  changePlayer.play();
};

const endGame = function () {
  // Explosion de paillettes !
  confetti({
    particleCount: 500,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff0000', '#00ff00', '#0000ff'], // couleurs personnalisées
  });
};

startAudio.initialisation();
rollDice.initialisation();
victoryAudio.initialisation();
init();

// Rolling dice functionality
btnRoll.addEventListener('click', function () {
  if (playing) {
    rollDice.play();
    // 1. Generating a random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;

    // 2. Display dice
    diceEl.classList.remove('hidden');
    diceEl.src = `assets/images/dice-${dice}.png`;

    // 3. Checked for rolled 1
    if (dice !== 1) {
      // Add dice to the current score
      currentScore += dice;
      document.querySelector(`#current--${activePlayer}`).textContent =
        currentScore;
    } else {
      //switch to next player
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    // 1. Add current score to the active player's score
    scores[activePlayer] += currentScore;

    document.querySelector(`#score--${activePlayer}`).textContent =
      scores[activePlayer];

    // 2. Check if player's score is >= 100
    if (scores[activePlayer] >= 100) {
      // Finish the game
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');

      victoryAudio.play();
      confettiTimer = setInterval(() => {
        endGame();
      }, 800);
    } else {
      // Switch to the next player
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', init);

// LOADING ASSETS
const assetsToLoad = {
  images: [
    'assets/images/dice-1.png',
    'assets/images/dice-2.png',
    'assets/images/dice-3.png',
    'assets/images/dice-4.png',
    'assets/images/dice-5.png',
    'assets/images/dice-6.png',
    'assets/images/play-1003-svgrepo-com.svg',
  ],
  sounds: [
    'assets/audios/freesound_community-game-start-6104.mp3',
    'assets/audios/freesound_community-goodresult-82807.mp3',
    'assets/audios/sergequadrado-lucky-guitar-sound-379745.mp3',
    'assets/audios/u_qpfzpydtro-dice-142528.mp3',
  ],
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = reject;
    img.src = src;
  });
}

function loadAudio(src) {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    audio.oncanplaythrough = resolve;
    audio.onerror = reject;
    audio.src = src;
  });
}

async function initLoader() {
  const btnStart = document.getElementById('btn-start');
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');

  // Simulation de chargement (remplace par tes vrais fetch/load)
  let loadedCount = 0;
  const total = assetsToLoad.images.length + assetsToLoad.sounds.length;

  const updateProgress = () => {
    loadedCount++;
    const percentage = Math.round((loadedCount / total) * 100);

    // Mise à jour visuelle
    progressBar.style.width = `${percentage}%`;
    progressText.innerText = `loading resources... ${percentage}%`;
  };

  const loadPromises = [
    ...assetsToLoad.images.map(src => loadImage(src).then(updateProgress)),
    ...assetsToLoad.sounds.map(src => loadAudio(src).then(updateProgress)),
  ];

  try {
    await Promise.all(loadPromises);

    btnStart.style.display = 'flex'; // On montre le bouton

    btnStart.addEventListener('click', () => {
      // Ce clic DEVERROUILLE l'audio
      document.getElementById('loader').style.display = 'none';
      init();
    });
  } catch (err) {
    progressText.innerText = 'Erreur fatale lors du chargement.';
    progressText.style.color = '#ff4444';
  }
}

//======================== Modal action
btnDescription.addEventListener('click', function () {
  description.classList.remove('hidden');
  overlayModal.classList.remove('hidden');
});

overlayModal.addEventListener('click', function () {
  description.classList.add('hidden');
  overlayModal.classList.add('hidden');
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    description.classList.add('hidden');
    overlayModal.classList.add('hidden');
  }
});

// initialisation loading screen
initLoader();
