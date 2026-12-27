

// The guide, circling, notes and the case file. Burrow itself is in laptop.js, which has to load
// first because it draws the pages that get circled here. Drawing circles is in circling.js.

const laptopSide = document.querySelector('.laptop-side');
const searchBar = document.querySelector('.search');
const burrowScreen = document.querySelector('.screen');
const photoArea = document.querySelector('.photo-area');
const notes = document.querySelector('.notes');
const notesDoc = document.querySelector('.notes-doc');
const burrowTab = document.querySelector('#burrow-tab');
const notesTab = document.querySelector('#notes-tab');
const sideButtons = document.querySelector('.side-buttons');
const searchButton = document.querySelector('#search-button');
const fileButton = document.querySelector('#file-button');
const caseFile = document.querySelector('.case-file');
const verdict = document.querySelector('.verdict');
const aliceText = document.querySelector('#alice-text');
const tourCard = document.querySelector('.tour-card');
const nextButton = document.querySelector('.next-button');
const skipButton = document.querySelector('.skip-button');

const progress = load('case01Laptop', { circled: [], picked: '', doc: '', guided: false, solved: false });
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
  const photoSource = `${page.title}, ${page.site}`;

  if (isMark(part)) return { text: 'Something in the photo', source: photoSource };
  if (id === 'photo' && part in photoSpots) return { text: photoSpots[part], source: photoSource };

  const post = page.posts[part];
  const source = [page.title, page.site, post.when].filter(Boolean).join(', ');
  return { text: post.text, source };
}

function describeFolderClue(name) {
  const [text, source] = isMark(name) ? ['Something in the photo', 'The last photo'] : folderClues[name];
  return { text, source };
}

function isFound(name) {
  return progress.circled.some((key) => proofs[key] === name);
}

function countFound() {
  return Object.keys(facts).filter(isFound).length;
}

function reactTo(key) {
  if (cleared.includes(proofs[key]) && cleared.filter(isFound).length === 1) {
    return 'That clears them, so I’ve crossed out their name. After this case, you’ll have to do that alone.';
  }
  if (key === 'duchess-1' && isFound('table')) return 'Haven’t we seen pepper somewhere else?';

  const line = aliceSays[key] ?? 'I don’t see anything there, but keep it if you do.';
  const isFirst = progress.circled.length + folder.circled.length === 1;
  return isFirst ? `${line} Everything you circle goes in Notes.` : line;
}

function toggleClue(key) {
  if (progress.circled.includes(key)) {
    progress.circled = progress.circled.filter((other) => other !== key);
    say('Rubbed out.');
  } else {
    progress.circled.push(key);
    say(reactTo(key));
  }

  save();
  showCircles();
  showNotes();
  showCaseFile();
}

function makeRing() {
  return document.querySelector('#ring-template').content.cloneNode(true);
}

function showCircles() {
  document.querySelectorAll('[data-key]').forEach((button) => {
    const circled = progress.circled.includes(button.dataset.key);
    button.classList.toggle('circled', circled);
    button.setAttribute('aria-pressed', circled);
  });

  const marks = progress.circled.filter((key) => key.startsWith('photo-mark:'));
  showMarks(photoArea, marks.map((key) => key.replace('photo-', '')), (mark) => {
    const button = document.createElement('button');
    button.className = 'photo-spot circled';
    button.append(makeRing());
    button.addEventListener('click', () => toggleClue(`photo-${mark}`));
    return button;
  });
}

function makeClue(button, key) {
  button.dataset.key = key;
  button.append(makeRing());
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
    words.className = 'clue-words';
    words.textContent = text.textContent;
    button.append(words);

    makeClue(button, `${id}-${i}`);
    words.append(button.querySelector('.ring'));
    text.replaceWith(button);
  });

  showCircles();

  // laptop.js already has a line for the photo
  if (PAGES[id].hasPhoto) return;

  if (progress.circled.length + folder.circled.length > 0) {
    say('Anything here worth circling?');
  } else {
    say(canDraw
      ? 'Drag a circle round anything that matters, or just click it.'
      : 'Tap anything that matters to circle it.');
  }
}

/* notes */

function showNotes() {
  const clues = [
    ...folder.circled.filter((name) => isMark(name) || name in folderClues).map(describeFolderClue),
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

function saveNotes() {
  progress.doc = notesDoc.innerHTML;
  save();
}

function addToNotes(text, source) {
  const quote = document.createElement('blockquote');
  const from = document.createElement('cite');
  from.textContent = source;
  quote.append(text, from);

  // an empty line under it, with the cursor there ready to type
  const line = document.createElement('p');
  line.append(document.createElement('br'));

  const last = notesDoc.lastElementChild;
  if (last && !last.textContent.trim()) last.remove();
  notesDoc.append(quote, line);
  saveNotes();

  notesDoc.focus();
  window.getSelection().collapse(line, 0);
  line.scrollIntoView({ block: 'nearest' });
  say('Good. Now write what you think it means.');
}

// execCommand is old, but it's still the only simple way to do this and it keeps undo working
function formatNotes(command, value) {
  notesDoc.focus();
  const isHeading = document.queryCommandValue('formatBlock') === 'h2';
  document.execCommand(command, false, command === 'formatBlock' && isHeading ? 'p' : value);
  saveNotes();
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
    row.classList.toggle('crossed-out', found && cleared.includes(name));
  });

  fileButton.textContent = `Case file, ${countFound()} of ${Object.keys(facts).length}`;
  verdict.textContent = '';
}

function nameGuest(event) {
  event.preventDefault();
  const { picked } = progress;

  if (!picked) {
    verdict.textContent = 'Pick a name first.';
  } else if (cleared.includes(picked) && isFound(picked)) {
    verdict.textContent = 'You already crossed that one out.';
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
  showTab('notes');
  window.scrollTo(0, 0);
  say(notesTab.textContent === 'Notes'
    ? 'This page is yours. Circle something first, then write about it here.'
    : 'This page is yours. Write down what you think happened.');
}

function openBurrow() {
  if (!notes.hidden) say('Back to it. What haven’t you checked yet?');
  showTab('burrow');
}

function giveHint() {
  if (!isFound('table') && !location.hash) {
    say('Try a place from the receipt.');
    return;
  }

  const hint = hints.find(([name]) => !isFound(name));
  say(hint ? hint[1] : 'You have enough. Read your file again and decide.');
}

/* Alice's guide */

function showTourStep(step) {
  const { tab, file, title, text } = tour[step];
  const isLast = step === tour.length - 1;
  tourStep = step;

  // case-file.css uses the number to move the card and darken everything else
  document.body.dataset.tour = step + 1;
  showTab(tab);
  showFile(Boolean(file));
  [laptopSide, caseFile, sideButtons].forEach((part) => { part.inert = true; });

  tourCard.hidden = false;
  tourCard.querySelector('.tour-title').textContent = title;
  tourCard.querySelector('.tour-text').textContent = text;
  nextButton.textContent = isLast ? 'Start searching' : 'Next';
  skipButton.hidden = isLast;
  tourCard.focus({ preventScroll: true });
}

function endTour() {
  if (tourStep === -1) return;

  tourStep = -1;
  delete document.body.dataset.tour;
  tourCard.hidden = true;
  [laptopSide, caseFile, sideButtons].forEach((part) => { part.inert = false; });

  progress.guided = true;
  save();
  showTab('burrow');
  showFile(false);
  say('Over to you. Try searching for something from the folder.');
  document.querySelector('#home h2').focus({ preventScroll: true });
}

/* start */

document.querySelectorAll('[data-spot]').forEach((button) => {
  makeClue(button, `photo-${button.dataset.spot}`);
});
photoArea.addEventListener('mark', (event) => toggleClue(`photo-${event.detail}`));

document.querySelectorAll('[name="suspect"]').forEach((input) => {
  input.checked = input.value === progress.picked;
  input.addEventListener('change', () => {
    progress.picked = input.value;
    verdict.textContent = '';
    save();
  });
});

if (progress.doc) notesDoc.innerHTML = progress.doc;
document.execCommand('defaultParagraphSeparator', false, 'p');
notesDoc.addEventListener('input', saveNotes);
notesDoc.addEventListener('paste', (event) => {
  // only the words, not the fonts and colors from wherever it was copied
  event.preventDefault();
  document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
});

document.querySelectorAll('[data-format]').forEach((button) => {
  // keeps what you selected in your notes selected
  button.addEventListener('mousedown', (event) => event.preventDefault());
  button.addEventListener('click', () => formatNotes(button.dataset.format, button.dataset.value));
});

// the "Look up" links, in case you're on Notes or the same search is already open
caseFile.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    showTab('burrow');
    showFile(false);
  }
});

burrowTab.addEventListener('click', openBurrow);
notesTab.addEventListener('click', openNotes);
searchButton.addEventListener('click', () => showFile(false));
fileButton.addEventListener('click', () => showFile(true));
document.querySelector('.hint-button').addEventListener('click', giveHint);
document.querySelector('.name-guest').addEventListener('submit', nameGuest);
document.querySelector('.close-case').addEventListener('click', forgetCase);
skipButton.addEventListener('click', endTour);
nextButton.addEventListener('click', () => {
  if (tourStep < tour.length - 1) {
    showTourStep(tourStep + 1);
  } else {
    endTour();
  }
});

// laptop.js added its own listener first, so the new page is already there
window.addEventListener('hashchange', () => {
  if (progress.solved) return;

  endTour();
  showTab('burrow');
  setUpPage();
  burrowScreen.scrollTop = 0;
});

setUpPage();
showNotes();
showCaseFile();

if (progress.solved) {
  showSolved();
} else if (!progress.guided && !location.hash) {
  showTourStep(0);
}



