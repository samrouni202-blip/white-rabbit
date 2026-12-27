
// Circling, notes and the case file. Burrow itself is in laptop.js, which has to load first
// because it draws the pages that get circled here.

const searchBar = document.querySelector('.search');
const burrowScreen = document.querySelector('.screen');
const notes = document.querySelector('.notes');
const notesText = document.querySelector('#notes-text');
const burrowTab = document.querySelector('#burrow-tab');
const notesTab = document.querySelector('#notes-tab');
const searchButton = document.querySelector('#search-button');
const fileButton = document.querySelector('#file-button');
const caseFile = document.querySelector('.case-file');
const verdict = document.querySelector('.verdict');
const aliceText = document.querySelector('#alice-text');
const hintButton = document.querySelector('.hint-button');
const tourButtons = document.querySelector('.tour-buttons');
const nextButton = document.querySelector('.next-button');

const progress = load('case01Laptop', { circled: [], picked: '', notes: '', toured: false, solved: false });
const folder = load('case01', { circled: [] });
let tourStep = -1;

function load(key, empty) {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(key)) };
  } catch {
    return empty;
  }
}

function save() {
  localStorage.setItem('case01Laptop', JSON.stringify(progress));
}

function say(text) {
  aliceText.textContent = text;
}

/* clues */

function describeClue(key) {
  const [id, part] = key.split('-');
  const page = PAGES[id];

  if (id === 'photo' && part in photoSpots) {
    return { text: photoSpots[part], source: `${page.title}, ${page.site}` };
  }

  const post = page.posts[part];
  const source = [page.title, page.site, post.when].filter(Boolean).join(', ');
  return { text: post.text, source };
}

function isFound(name) {
  return progress.circled.some((key) => proofs[key] === name);
}

function countFound() {
  return Object.keys(facts).filter(isFound).length;
}

function react(key) {
  const name = clearedNames[proofs[key]];

  if (name) {
    const cleared = Object.keys(clearedNames).filter(isFound).length;
    return cleared === 1
      ? `That clears ${name}, so I’ve crossed out the name. After this case, you’ll have to do that alone.`
      : `That clears ${name} too.`;
  }

  return progress.circled.length === 1 ? `${aliceSays[key]} I’ve put it in your notes.` : aliceSays[key];
}

function toggleClue(key) {
  if (progress.circled.includes(key)) {
    progress.circled = progress.circled.filter((other) => other !== key);
    say('Rubbed out.');
  } else {
    progress.circled.push(key);
    say(react(key));
  }

  save();
  showCircles();
  showNotes();
  showCaseFile();
}

function showCircles() {
  document.querySelectorAll('[data-key]').forEach((button) => {
    const circled = progress.circled.includes(button.dataset.key);
    button.classList.toggle('circled', circled);
    button.setAttribute('aria-pressed', circled);
  });
}

function makeClue(button, key) {
  button.dataset.key = key;
  button.append(document.querySelector('#ring-template').content.cloneNode(true));
  button.addEventListener('click', () => toggleClue(key));
}

// laptop.js draws the posts as plain text, this turns them into buttons
function setUpPage() {
  const id = new URLSearchParams(location.hash.slice(1)).get('page');
  if (!Object.hasOwn(PAGES, id)) return;

  document.querySelectorAll('#page-posts .post__text').forEach((text, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'post__text post-clue';

    // the ring goes around the words, not the whole row
    const words = document.createElement('span');
    words.textContent = text.textContent;
    button.append(words);

    makeClue(button, `${id}-${i}`);
    words.append(button.querySelector('.ring'));
    text.replaceWith(button);
  });

  showCircles();

  if (progress.circled.length === 0) {
    say(PAGES[id].hasPhoto
      ? 'Click anything that matters to circle it. That works in the photo too.'
      : 'Click anything that matters to circle it.');
  }
}

/* notes */

function showNotes() {
  const clues = [
    ...folder.circled.filter((name) => name in folderClues).map((name) => {
      const [text, source] = folderClues[name];
      return { text, source };
    }),
    ...progress.circled.map(describeClue),
  ];

  const items = clues.map(({ text, source }) => {
    const item = document.querySelector('#circled-template').content.cloneNode(true);
    item.querySelector('.circled-text').textContent = text;
    item.querySelector('.circled-source').textContent = source;
    item.querySelector('button').addEventListener('click', () => addToNotes(text, source));
    return item;
  });

  document.querySelector('.circled-list').replaceChildren(...items);
  document.querySelector('.nothing-circled').hidden = clues.length > 0;
  notesTab.textContent = clues.length > 0 ? `Notes, ${clues.length} circled` : 'Notes';
}

function addToNotes(text, source) {
  const before = notesText.value.trimEnd();
  notesText.value = `${before}${before ? '\n\n' : ''}${text}\n(${source})\n`;
  progress.notes = notesText.value;
  save();

  notesText.focus();
  notesText.scrollTop = notesText.scrollHeight;
  say('Good. Now write what you think it means.');
}

/* case file */

function showCaseFile() {
  document.querySelectorAll('[data-fact]').forEach((row) => {
    const name = row.dataset.fact;
    const found = isFound(name);
    const fact = row.querySelector('.fact');
    const [text, source] = found ? facts[name] : ['Not found yet', ''];

    fact.classList.toggle('missing', !found);
    fact.querySelector('span').textContent = text;
    fact.querySelector('small').textContent = source;
    row.classList.toggle('crossed-out', found && name in clearedNames);
  });

  fileButton.textContent = `Case file, ${countFound()} of ${Object.keys(facts).length}`;
  verdict.textContent = '';
}

function nameGuest(event) {
  event.preventDefault();
  const { picked } = progress;

  if (!picked) {
    verdict.textContent = 'Pick a name first.';
  } else if (picked in clearedNames && isFound(picked)) {
    verdict.textContent = 'We crossed that one out. They were somewhere else at six.';
  } else if (picked === answer.name && answer.needs.every(isFound)) {
    solveCase();
  } else {
    // says the same for everyone, so it doesn't give the answer away
    verdict.textContent = 'Your file doesn’t prove that yet.';
  }
}

function solveCase() {
  progress.solved = true;
  save();

  // desk.js uses this to close the folder and open the next case
  const solvedCases = Number(localStorage.getItem('solvedCases')) || 0;
  localStorage.setItem('solvedCases', Math.max(solvedCases, 1));

  showSolved();
  document.querySelector('.solved h2').focus();
}

function showSolved() {
  showFile(false);
  document.body.classList.add('is-solved');
  document.querySelector('.solved').hidden = false;
  caseFile.inert = true;
  window.scrollTo(0, 0);
}

// so "Play again" on the desk starts from the beginning
function forgetCase() {
  localStorage.removeItem('case01');
  localStorage.removeItem('case01Laptop');
}

/* switching between things */

function showTab(name) {
  const onNotes = name === 'notes';

  searchBar.hidden = onNotes;
  burrowScreen.hidden = onNotes;
  notes.hidden = !onNotes;
  burrowTab.setAttribute('aria-pressed', !onNotes);
  notesTab.setAttribute('aria-pressed', onNotes);
}

// only matters on small screens, bigger ones always show both
function showFile(show) {
  document.body.classList.toggle('showing-file', show);
  searchButton.setAttribute('aria-pressed', !show);
  fileButton.setAttribute('aria-pressed', show);
  window.scrollTo(0, 0);
}

function openNotes() {
  endTour();
  showTab('notes');
  window.scrollTo(0, 0);
  say(notesTab.textContent === 'Notes'
    ? 'This page is yours. Circle something first, then write about it here.'
    : 'This page is yours. Write down what you think happened.');
}

function openBurrow() {
  endTour();
  showTab('burrow');
  say('Back to it. What haven’t you checked yet?');
}

function giveHint() {
  const hint = hints.find(([name]) => !isFound(name));
  say(hint ? hint[1] : 'You have enough. Read your case file again and decide.');
}

/* Alice's tour */

function pointAt(targets) {
  document.querySelector('.pointed-at')?.classList.remove('pointed-at');

  // things that are hidden don't have any boxes on the page
  const target = targets
    .map((selector) => document.querySelector(selector))
    .find((element) => element.getClientRects().length > 0);
  target?.classList.add('pointed-at');
}

function showTourStep(step) {
  tourStep = step;
  tourButtons.hidden = false;
  hintButton.hidden = true;
  nextButton.textContent = step === tour.length - 1 ? 'Start searching' : 'Next';
  pointAt(tour[step].targets);
  say(tour[step].text);
}

function endTour() {
  if (tourStep === -1) return;

  tourStep = -1;
  tourButtons.hidden = true;
  hintButton.hidden = false;
  pointAt([]);
  progress.toured = true;
  save();
}

function finishTour() {
  endTour();
  say('Over to you. Try searching for something from the folder.');
  document.querySelector('#search-input').focus({ preventScroll: true });
}

/* start */

document.querySelectorAll('[data-spot]').forEach((button) => {
  makeClue(button, `photo-${button.dataset.spot}`);
});

document.querySelectorAll('[name="suspect"]').forEach((input) => {
  input.checked = input.value === progress.picked;
  input.addEventListener('change', () => {
    progress.picked = input.value;
    verdict.textContent = '';
    save();
  });
});

notesText.value = progress.notes;
notesText.addEventListener('input', () => {
  progress.notes = notesText.value;
  save();
});

// the "Look up" links, in case you're on Notes or the same search is already open
caseFile.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    endTour();
    showTab('burrow');
    showFile(false);
  }
});

burrowTab.addEventListener('click', openBurrow);
notesTab.addEventListener('click', openNotes);
searchButton.addEventListener('click', () => showFile(false));
fileButton.addEventListener('click', () => {
  endTour();
  showFile(true);
});
hintButton.addEventListener('click', giveHint);
nextButton.addEventListener('click', () => {
  if (tourStep < tour.length - 1) {
    showTourStep(tourStep + 1);
  } else {
    finishTour();
  }
});
document.querySelector('.skip-button').addEventListener('click', finishTour);
document.querySelector('.name-guest').addEventListener('submit', nameGuest);
document.querySelector('.close-case').addEventListener('click', forgetCase);

// laptop.js added its own listener first, so the new page is already there
window.addEventListener('hashchange', () => {
  if (progress.solved) return;

  endTour();
  showTab('burrow');
  setUpPage();
});

setUpPage();
showNotes();
showCaseFile();

if (progress.solved) {
  showSolved();
} else if (!progress.toured && !location.hash) {
  showTourStep(0);
}



