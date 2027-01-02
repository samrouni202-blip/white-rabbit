// The laptop in case 02: the shop photos, circling, your notes and the case file.
// Burrow itself is in laptop.js, which has to load first because it draws the pages that get
// circled here. Drawing circles is in circling.js, and the notes page is in notes.js.

const searchBar = document.querySelector('.search');
const burrowScreen = document.querySelector('.screen');
const photoArea = document.querySelector('.photo-area');
const notesScreen = document.querySelector('.notes');
const burrowTab = document.querySelector('#burrow-tab');
const notesTab = document.querySelector('#notes-tab');
const searchButton = document.querySelector('#search-button');
const fileButton = document.querySelector('#file-button');
const caseFile = document.querySelector('.case-file');
const shopRows = [...document.querySelectorAll('[data-shop]')];
const verdict = document.querySelector('.verdict');
const aliceText = document.querySelector('#alice-text');

const progress = load('case02Laptop', {
  circled: [], crossedOut: [], picked: '', notes: '', hints: 0, solved: false,
});
const folder = load('case02', { opened: true, circled: [] });

const notes = new Notes((page) => {
  progress.notes = page;
  save();
});

let photoPage = '';

function load(key, empty) {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(key)) };
  } catch {
    return empty;
  }
}

function save() {
  localStorage.setItem('case02Laptop', JSON.stringify(progress));
  localStorage.setItem('case02', JSON.stringify(folder));
}

function say(text) {
  aliceText.textContent = text;
}

/* clues */

// The photo in the post is the same one that's in the folder. Its circles are saved with the
// folder, so they show up in both places.
function isFolderPhoto(key) {
  const [id, part] = key.split('-');
  return id === 'post' && (isMark(part) || part in photoSpots.post);
}

function isCircled(key) {
  return isFolderPhoto(key)
    ? folder.circled.includes(key.replace('post-', ''))
    : progress.circled.includes(key);
}

function toggleClue(key) {
  const place = isFolderPhoto(key) ? folder : progress;
  const name = isFolderPhoto(key) ? key.replace('post-', '') : key;

  if (place.circled.includes(name)) {
    place.circled = place.circled.filter((other) => other !== name);
    say('Rubbed out.');
  } else {
    place.circled.push(name);
    say('Circled. It’s in your notes.');
  }

  verdict.textContent = '';
  save();
  showCircles();
  showNotes();
}

function describeFolderClue(name) {
  if (isMark(name)) return { text: 'Something in the photo', source: 'The photo in the post' };
  if (name in photoSpots.post) return { text: photoSpots.post[name][0], source: 'The photo in the post' };

  const [text, source] = folderClues[name];
  return { text, source };
}

function describeClue(key) {
  const [id, part] = key.split('-');
  const page = PAGES[id];
  const photoSource = `${page.title}, ${page.site}`;

  if (isMark(part)) return { text: 'Something in the photo', source: photoSource };
  if (id in photoSpots && part in photoSpots[id]) return { text: photoSpots[id][part][0], source: photoSource };

  const post = page.posts[part];
  return { text: post.text, source: [page.title, page.site, post.when].filter(Boolean).join(', ') };
}

/* circles */

function makeRing() {
  return document.querySelector('#ring-template').content.cloneNode(true);
}

function makeClue(button, key) {
  button.type = 'button';
  button.dataset.key = key;
  button.append(makeRing());
  button.addEventListener('click', () => toggleClue(key));
}

function showCircles() {
  document.querySelectorAll('[data-key]').forEach((button) => {
    const circled = isCircled(button.dataset.key);
    button.classList.toggle('circled', circled);
    button.setAttribute('aria-pressed', circled);
  });

  if (!photoPage) return;

  const start = `${photoPage}-`;
  const keys = photoPage === 'post' ? folder.circled.map((name) => start + name) : progress.circled;
  const marks = keys
    .filter((key) => key.startsWith(start))
    .map((key) => key.replace(start, ''))
    .filter(isMark);

  showMarks(photoArea, marks, (mark) => {
    const button = document.createElement('button');
    button.className = 'photo-spot circled';
    button.append(makeRing());
    button.addEventListener('click', () => toggleClue(start + mark));
    return button;
  });
}

/* pages */

function showPhoto(id) {
  const [drawing, label] = shopPhotos[id];
  const svg = photoArea.querySelector('svg');
  svg.setAttribute('aria-label', label);
  svg.querySelector('use').setAttribute('href', drawing);

  photoArea.querySelectorAll('button').forEach((button) => button.remove());

  Object.entries(photoSpots[id]).forEach(([name, [text, left, top, width, height]]) => {
    const button = document.createElement('button');
    button.className = 'photo-spot';
    button.setAttribute('aria-label', text);
    button.style.cssText = `--left: ${left}%; --top: ${top}%; --width: ${width}%; --height: ${height}%`;
    makeClue(button, `${id}-${name}`);
    photoArea.append(button);
  });
}

// laptop.js draws the posts as plain text, this turns them into buttons
function makePostsClickable(id) {
  document.querySelectorAll('#page-posts .post__text').forEach((text, i) => {
    const button = document.createElement('button');
    const words = document.createElement('span');
    button.className = 'post__text post-clue';
    words.className = 'clue-words';
    words.textContent = text.textContent;
    button.append(words);

    makeClue(button, `${id}-${i}`);

    // the ring goes around the words, not the whole row
    words.append(button.querySelector('.ring'));
    text.replaceWith(button);
  });
}

function setUpPage() {
  const id = new URLSearchParams(location.hash.slice(1)).get('page');
  photoPage = '';

  if (Object.hasOwn(PAGES, id)) {
    if (PAGES[id].hasPhoto) {
      photoPage = id;
      showPhoto(id);
    }
    makePostsClickable(id);
    showCircles();
  }

  stayOutOfIt();
}

// laptop.js has lines for case 01, but she only talks here when you ask or when nothing came up
function stayOutOfIt() {
  const results = document.querySelector('#results');
  const nothingFound = !results.hidden && !results.querySelector('li');
  if (!nothingFound) say('I’m here if you want a hint.');
}

/* notes */

function showNotes() {
  const clues = [...folder.circled.map(describeFolderClue), ...progress.circled.map(describeClue)];

  notes.showClues(clues);
  notesTab.textContent = clues.length > 0 ? `Notes, ${clues.length} circled` : 'Notes';
}

/* case file */

function showShops() {
  shopRows.forEach((row) => {
    const { shop } = row.dataset;
    const button = row.querySelector('.cross-out');
    const name = row.querySelector('label span').textContent;
    const crossedOut = progress.crossedOut.includes(shop);

    row.classList.toggle('crossed-out', crossedOut);
    row.querySelector('input').checked = shop === progress.picked;
    button.textContent = crossedOut ? 'Undo' : 'Cross out';
    button.setAttribute('aria-label', crossedOut ? `Undo crossing out ${name}` : `Cross out ${name}`);
  });
}

function crossOut(shop) {
  if (progress.crossedOut.includes(shop)) {
    progress.crossedOut = progress.crossedOut.filter((other) => other !== shop);
  } else {
    progress.crossedOut.push(shop);
  }

  verdict.textContent = '';
  save();
  showShops();
}

function namePlace(event) {
  event.preventDefault();
  const { picked } = progress;

  if (!picked) {
    verdict.textContent = 'Pick a place first.';
  } else if (progress.crossedOut.includes(picked)) {
    verdict.textContent = 'You crossed that one out.';
  } else if (!streetProof.some(isCircled) || !shopProof.some(isCircled)) {
    verdict.textContent = 'You can’t prove that yet. Circle what gives the street away, and something that ties your shop to it.';
  } else if (picked !== answer) {
    verdict.textContent = 'That doesn’t fit everything you circled. Look again.';
  } else {
    solveCase();
  }
}

function solveCase() {
  progress.solved = true;
  save();

  // desk.js uses this to close the folder and open the next case
  const solvedCases = Number(localStorage.getItem('solvedCases')) || 0;
  localStorage.setItem('solvedCases', Math.max(solvedCases, 2));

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
  localStorage.removeItem('case02');
  localStorage.removeItem('case02Laptop');
}

function giveHint() {
  const hints = streetProof.some(isCircled) ? shopHints : signHints;
  say(hints[progress.hints % hints.length]);
  progress.hints += 1;
  save();
}

/* switching between things */

function showTab(name) {
  const onNotes = name === 'notes';

  searchBar.hidden = onNotes;
  burrowScreen.hidden = onNotes;
  notesScreen.hidden = !onNotes;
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

/* start */

photoArea.addEventListener('mark', (event) => toggleClue(`${photoPage}-${event.detail}`));

burrowTab.addEventListener('click', () => showTab('burrow'));
notesTab.addEventListener('click', () => {
  showTab('notes');
  window.scrollTo(0, 0);
});
searchButton.addEventListener('click', () => showFile(false));
fileButton.addEventListener('click', () => showFile(true));

shopRows.forEach((row) => {
  const { shop } = row.dataset;

  row.querySelector('.cross-out').addEventListener('click', () => crossOut(shop));
  row.querySelector('input').addEventListener('change', () => {
    progress.picked = shop;
    verdict.textContent = '';
    save();
  });
});

// every link in the file is a search, so go back to the laptop to see it
caseFile.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    showTab('burrow');
    showFile(false);
  }
});

document.querySelector('.name-guest').addEventListener('submit', namePlace);
document.querySelector('.hint-button').addEventListener('click', giveHint);
document.querySelector('.close-case').addEventListener('click', forgetCase);

// laptop.js added its own listener first, so the new page is already there
window.addEventListener('hashchange', () => {
  if (progress.solved) return;

  showTab('burrow');
  setUpPage();
  burrowScreen.scrollTop = 0;
});

notes.start(progress.notes);
setUpPage();
showNotes();
showShops();

if (progress.solved) showSolved();
