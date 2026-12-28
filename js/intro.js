const buttons = document.querySelector('.intro-buttons');
const soundButton = document.querySelector('.sound-button');
const skipButton = document.querySelector('.skip-button');
const dark = document.querySelector('.dark');
const smallScreen = window.matchMedia('(max-width: 700px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// How fast the intro plays. 1 is the speed the times below are written for, lower is slower.
const SPEED = 0.87;

// All times are in seconds from the start of the intro.
const WATCH_IN = 23.7;
const CASE_FILE_IN = 25.7;
const BARS_IN = 27.1;
const STAMP_IN = 28.6;

// x and y move the board so the clue ends up in the middle of the screen
const clues = [
  { paper: '.receipt', note: '.note-left', x: 240, y: -185, start: 2.2 },
  { paper: '.search', note: '.note-person', x: 270, y: 150, start: 7.4 },
  { paper: '.photo', note: '.note-street', x: -290, y: 160, start: 13.6 },
  { paper: '.phone', note: '.note-rang', x: -290, y: -190, start: 18.8 },
];

// same order as the pins in index.html, the nose is last
const pinTimes = [
  1.48, 3.38, 7.09, 8.58, 11.92, 12.44, 12.98, 13.19,
  13.7, 14.25, 14.78, 18.86, 19.98, 22.84, 24.25,
];

// how much of the string is out at each time, it waits while we look at a clue
const stringTimes = [
  [1.7, 0],
  [3.5, 0.077], [6.1, 0.077],
  [8.7, 0.232], [11.5, 0.232],
  [14.9, 0.718], [17.5, 0.718],
  [20.1, 0.869], [22.6, 0.869],
  [23.2, 1],
];

let animations = [];
let soundOn = false;
let muted = false;

function animate(target, frames, start, length, options) {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  const animation = element.animate(frames, {
    delay: start * 1000,
    duration: length * 1000,
    fill: 'backwards',
    ...options,
  });

  animation.playbackRate = SPEED;
  animations.push(animation);
  return animation;
}

function drawLine(target, start, length) {
  animate(target, [
    { strokeDasharray: '1', strokeDashoffset: 1, opacity: 0 },
    { opacity: 1, offset: 0.02 },
    { strokeDasharray: '1', strokeDashoffset: 0, opacity: 1 },
  ], start, length);
}

function moveCamera() {
  const easing = 'cubic-bezier(.45, 0, .25, 1)';
  const end = CASE_FILE_IN + 1.4;
  const zoom = smallScreen.matches ? 3.1 : 2.05;
  // the board sits near the top on phones, so bring it back to the middle
  const lift = smallScreen.matches ? '17vh' : '0vh';

  const shot = (time, scale, x, y) => ({
    offset: time / end,
    transform: `translateY(${lift}) scale(${scale}) translate(calc(${x} * var(--u)), calc(${y} * var(--u)))`,
    easing,
  });

  const frames = [shot(0, 1.1, 20, -40)];

  clues.forEach(({ x, y, start }) => {
    const closeUp = shot(start + 1.1, zoom, x, y);
    closeUp.easing = 'linear';

    frames.push(
      shot(start, 1, 0, 0),
      closeUp,
      shot(start + 3.9, zoom * 1.03, x, y),
      shot(start + 4.7, 1, 0, 0),
    );
  });

  // no last frame, so it ends wherever the CSS puts the board
  frames.push(shot(CASE_FILE_IN, 1, 0, 0));
  animate('.board', frames, 0, end);
}

function showClue({ paper, note, start }) {
  const press = [{ scale: 1 }, { scale: 0.985, offset: 0.3 }, { scale: 1 }];

  animate(paper, press, start + 1.3, 0.42);
  animate(note, press, start + 1.3, 0.42);
  drawLine(`${paper} .marker`, start + 1.65, 1);

  writeNote(note, start + 2.9, 1.25);
}

function splitLetters(text) {
  [...text.childNodes].forEach((node) => {
    // skip the line break
    if (node.nodeType !== Node.TEXT_NODE) return;

    const letters = [...node.textContent].map((character) => {
      const letter = document.createElement('span');
      letter.className = 'letter';
      letter.textContent = character;
      return letter;
    });
    node.replaceWith(...letters);
  });
}

// uncovers the letters from left to right, one after the other
function writeNote(note, start, length) {
  const letters = document.querySelectorAll(`${note} .letter`);
  const each = length / letters.length;

  letters.forEach((letter, i) => {
    animate(letter, [
      { clipPath: 'inset(-20% 120% -20% -20%)' },
      { clipPath: 'inset(-20% -20% -20% -20%)' },
    ], start + i * each, each);
  });
}

function drawRabbit() {
  const start = stringTimes[0][0];
  const length = stringTimes.at(-1)[0] - start;
  const frames = stringTimes.map(([time, drawn]) => ({
    offset: (time - start) / length,
    strokeDasharray: '1',
    strokeDashoffset: 1 - drawn,
  }));

  document.querySelectorAll('use.string-line, .string-shadow').forEach((line) => {
    animate(line, frames, start, length);
    animate(line, [{ opacity: 0 }, { opacity: 1 }], start, 0.05);
  });
  drawLine('.loose-ends', 23.2, 0.3);

  document.querySelectorAll('.pin').forEach((pin, i) => {
    animate(pin, [{ scale: 2.2, opacity: 0 }, {}], pinTimes[i], 0.22, {
      easing: 'cubic-bezier(.3, 1.4, .5, 1)',
    });
  });

  animate('.board', [{ opacity: 0 }, {}], 22.9, 1, { pseudoElement: '::after' });
  animate('.stopwatch', [{ scale: 1.25, opacity: 0 }, {}], WATCH_IN, 0.2, { easing: 'ease-out' });
}

function showCaseFile() {
  const from = smallScreen.matches
    ? { translate: '0 60vh', rotate: '4deg' }
    : { translate: '42vw 6vh', rotate: '8deg' };

  animate('.case-file', [from, {}], CASE_FILE_IN + 0.4, 1.1, {
    easing: 'cubic-bezier(.16, .9, .24, 1)',
  });

  document.querySelectorAll('.redactions path').forEach((bar, i) => {
    animate(bar, [{ scale: '0 1' }, {}], BARS_IN + i * 0.1, 0.24, { easing: 'ease-in-out' });
  });

  const stamp = animate('.start-stamp', [{ scale: 1.35, opacity: 0 }, {}], STAMP_IN, 0.22, {
    easing: 'ease-in',
  });
  stamp.onfinish = () => {
    skipButton.textContent = 'Replay intro';
  };
}

function playIntro() {
  animations.forEach((animation) => animation.cancel());
  animations = [];
  skipButton.textContent = 'Skip';
  window.scrollTo(0, 0);

  dark.getAnimations().forEach((lamp) => {
    lamp.playbackRate = SPEED;
    lamp.currentTime = 0;
    lamp.play();
  });

  moveCamera();
  clues.forEach(showClue);
  drawRabbit();
  showCaseFile();

  if (soundOn) {
    startSound({
      clues,
      pinTimes,
      watchTime: WATCH_IN,
      caseFileTime: CASE_FILE_IN + 0.4,
      barTime: BARS_IN,
      stampTime: STAMP_IN + 0.18,
      speed: SPEED,
      // the stamp is the last animation to finish
      clock: animations.at(-1),
    });
  }
}

function skipIntro() {
  [...animations, ...dark.getAnimations()].forEach((animation) => animation.finish());

  if (soundOn) {
    stopSound();
  }
}

// Browsers only allow sound after a click, so the first play is always silent.
function changeSound() {
  if (!soundOn) {
    soundOn = true;
    soundButton.textContent = 'Mute';
    playIntro();
    return;
  }

  muted = !muted;
  muteSound(muted);
  soundButton.textContent = muted ? 'Unmute' : 'Mute';
}

if (!reducedMotion.matches) {
  document.querySelectorAll('.note span').forEach(splitLetters);
  buttons.hidden = false;
  soundButton.addEventListener('click', changeSound);
  skipButton.addEventListener('click', () => {
    if (skipButton.textContent === 'Skip') {
      skipIntro();
    } else {
      playIntro();
    }
  });

  playIntro();
}
