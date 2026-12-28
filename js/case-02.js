// The folder for case 02. Nobody says what's a clue in this one, so it only keeps what you circle.
// Drawing the circles is in circling.js.

const alice = document.querySelector('.alice');
const aliceTitle = document.querySelector('.alice__title');
const aliceText = document.querySelector('.alice__text');
const photo = document.querySelector('[data-photo]');
const clueButtons = [...document.querySelectorAll('[data-clue]')];

const saved = loadCase();

function loadCase() {
  const empty = { opened: false, circled: [] };

  try {
    return { ...empty, ...JSON.parse(localStorage.getItem('case02')) };
  } catch {
    return empty;
  }
}

function saveCase() {
  localStorage.setItem('case02', JSON.stringify(saved));
}

/* picking things up */

function putBack() {
  document.querySelector('dialog[open]')?.close();
}

function pickUp(name) {
  putBack();

  const closeUp = document.querySelector(`#${name}`);
  closeUp.showModal();
  closeUp.scrollTop = 0;
}

/* circles */

function makeRing() {
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const shape = document.createElementNS('http://www.w3.org/2000/svg', 'use');

  ring.setAttribute('class', 'clue__ring');
  ring.setAttribute('aria-hidden', 'true');
  shape.setAttribute('href', '#ring');
  ring.append(shape);
  return ring;
}

// for something in the photo that isn't one of the clues
function makeMark(mark) {
  const button = document.createElement('button');
  button.className = 'photo__spot clue clue--circled';
  button.append(makeRing());
  button.addEventListener('click', () => toggleCircle(mark));
  return button;
}

function toggleCircle(name) {
  if (saved.circled.includes(name)) {
    saved.circled = saved.circled.filter((other) => other !== name);
  } else {
    saved.circled.push(name);
  }

  saveCase();
  showCircles();
}

function showCircles() {
  clueButtons.forEach((button) => {
    const circled = saved.circled.includes(button.dataset.clue);
    button.classList.toggle('clue--circled', circled);
    button.setAttribute('aria-pressed', circled);
  });

  showMarks(photo, saved.circled.filter(isMark), makeMark);
}

/* Alice */

function aliceSays(title, text) {
  aliceTitle.textContent = title;
  aliceText.textContent = text;
}

// The laptop for this case isn't made yet. When it is, this only has to open case-02-laptop.html.
function openLaptop() {
  aliceSays('The laptop isn’t ready yet', 'You can still look through the folder. Everything you circle is saved for later.');
  alice.scrollIntoView({ block: 'nearest' });
}

/* start */

document.querySelectorAll('[data-opens]').forEach((button) => {
  button.addEventListener('click', () => pickUp(button.dataset.opens));
});

document.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', putBack);
});

document.querySelectorAll('dialog').forEach((closeUp) => {
  // clicking the top bar while something is open lands on the dialog itself
  closeUp.addEventListener('click', (event) => {
    if (event.target === closeUp) putBack();
  });
});

clueButtons.forEach((button) => {
  button.append(makeRing());
  button.addEventListener('click', () => toggleCircle(button.dataset.clue));
});

photo.addEventListener('mark', (event) => toggleCircle(event.detail));
document.querySelector('.object--laptop').addEventListener('click', openLaptop);

showCircles();

if (saved.circled.length > 0) {
  aliceTitle.textContent = 'Your notes are still here';
}

// the briefing only opens by itself the first time
if (!saved.opened) {
  saved.opened = true;
  saveCase();
  pickUp('briefing');
}
