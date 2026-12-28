// All the sounds are free CC0 recordings, see sounds/credits.txt for where they came from.

// how loud each one is, from 0 to 1
const volumes = {
  drone: 0.15,
  lamp: 0.5,
  paper: 0.5,
  pencil: 0.5,
  pin: 0.3,
  watch: 0.9,
  tick: 0.4,
  slide: 0.5,
  bar: 0.3,
  stamp: 0.8,
};

const sounds = {};
let cues = [];
let playing = [];
let soundMuted = false;
let introSpeed = 1;

for (const name in volumes) {
  sounds[name] = new Audio(`sounds/${name}.wav`);
  sounds[name].preload = 'auto';
}

function playSound(name) {
  // play a copy, so a sound can overlap itself
  const sound = sounds[name].cloneNode();
  sound.volume = volumes[name];
  sound.muted = soundMuted;
  // the only long one, so it has to slow down with the intro
  if (name === 'drone') sound.playbackRate = introSpeed;
  // skipping stops sounds that are still loading, which counts as an error
  sound.play().catch(() => {});
  playing.push(sound);
}

function playAt(name, time) {
  cues.push({ name, time });
}

// Follows the animation's clock, so sound and picture stay together on slow computers.
function followClock(clock) {
  const now = clock.currentTime / 1000;

  while (cues.length > 0 && cues[0].time <= now) {
    const { name, time } = cues.shift();
    // after switching tabs, don't play everything that was missed at once
    if (now - time < 0.3) {
      playSound(name);
    }
  }

  if (cues.length > 0) {
    requestAnimationFrame(() => followClock(clock));
  }
}

function startSound({ clues, pinTimes, watchTime, caseFileTime, barTime, stampTime, speed, clock }) {
  stopSound();
  introSpeed = speed;

  playAt('lamp', 0.5);
  // the drone file is cut to end when the watch lands
  playAt('drone', 1.5);

  clues.forEach(({ start }) => {
    playAt('paper', start + 1.3);
    playAt('pencil', start + 1.65);
    playAt('pencil', start + 2.9);
  });

  pinTimes.forEach((time) => playAt('pin', time + 0.07));

  playAt('watch', watchTime);
  for (let i = 1; i <= 5; i++) {
    // always a real second apart, however fast the intro is
    playAt('tick', watchTime + i * speed);
  }

  playAt('slide', caseFileTime);
  for (let i = 0; i < 12; i++) {
    playAt('bar', barTime + i * 0.1);
  }
  playAt('stamp', stampTime);

  cues.sort((a, b) => a.time - b.time);
  followClock(clock);
}

function stopSound() {
  playing.forEach((sound) => sound.pause());
  cues = [];
  playing = [];
}

function muteSound(muted) {
  soundMuted = muted;
  playing.forEach((sound) => {
    sound.muted = muted;
  });
}
