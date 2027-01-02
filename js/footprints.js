// Remembers what you do in the three cases, for the folder about you at the end.
// It only stays in this browser. Nothing gets sent anywhere.
// Goes last on every case page, with the number of the case: <script src="js/footprints.js" data-case="1">

const footprintCase = Number(document.currentScript.dataset.case);

// a longer break than this doesn't count as playing
const LONGEST_BREAK = 5 * 60 * 1000;

const rightNames = { 1: /^duchess$/, 2: /^cheese$/, 3: /\bcook\b/ };

const fullNames = {
  hatter: 'the Hatter',
  dormouse: 'the Dormouse',
  knave: 'the Knave',
  duchess: 'the Duchess',
  hare: 'the March Hare',
  rabbit: 'the White Rabbit',
  alice: 'Alice',
  dodo: 'Dodo’s Prizes',
  turtle: 'Mock Turtle Soup',
  bill: 'Bill’s Ladders',
};

const footprints = loadFootprints();

function loadFootprints() {
  const empty = {
    started: 0,
    finished: 0,
    lastSeen: 0,
    timePlayed: 0,
    searches: [],
    pages: {},
    circled: 0,
    rubbedOut: 0,
    wrongNames: [],
    hints: 0,
  };

  try {
    return { ...empty, ...JSON.parse(localStorage.getItem('footprints')) };
  } catch {
    return empty;
  }
}

function saveFootprints() {
  const now = Date.now();
  const sinceLast = now - footprints.lastSeen;

  footprints.started ||= now;
  if (sinceLast < LONGEST_BREAK) footprints.timePlayed += sinceLast;
  footprints.lastSeen = now;
  localStorage.setItem('footprints', JSON.stringify(footprints));
}

function rememberSearch(text) {
  const search = text.trim().slice(0, 40);
  if (search) footprints.searches.push(search);
}

function rememberPage() {
  const id = new URLSearchParams(location.hash.slice(1)).get('page');
  if (!Object.hasOwn(PAGES, id)) return;

  const { title, site } = PAGES[id];
  const key = `${footprintCase}/${id}`;
  footprints.pages[key] ??= { title, site, times: 0 };
  footprints.pages[key].times += 1;
}

function rememberCircle(button) {
  // a hand-drawn circle goes away when you click it
  const rubbedOut = button.matches('.photo-mark') || button.getAttribute('aria-pressed') !== 'true';
  footprints[rubbedOut ? 'rubbedOut' : 'circled'] += 1;
}

function rememberName(form) {
  if (document.body.classList.contains('is-solved')) {
    if (footprintCase === 3) footprints.finished = Date.now();
    return;
  }

  // case 03 has a box to type in, the other two have a list
  const input = form.querySelector('input:checked') ?? form.querySelector('input[type="text"]');
  const name = input?.value.toLowerCase().trim();
  if (!name || rightNames[footprintCase].test(name)) return;

  const known = Object.keys(fullNames).find((word) => name.includes(word));
  footprints.wrongNames.push({
    name: known ? fullNames[known] : `“${input.value.trim().slice(0, 30)}”`,
    case: footprintCase,
  });
}

/* All of these are on the document, so they run after the page's own listeners. */

function followPlayer() {
  document.addEventListener('submit', ({ target }) => {
    if (target.matches('#search')) {
      rememberSearch(document.querySelector('#search-input').value);
    } else if (target.matches('.name-guest, .accusation')) {
      rememberName(target);
    }
    saveFootprints();
  });

  document.addEventListener('click', ({ target }) => {
    const clue = target.closest('[data-clue], [data-key], .photo-mark');
    const link = target.closest('a[href^="#search="]');

    if (clue) rememberCircle(clue);
    if (link && link.id !== 'page-back') rememberSearch(new URLSearchParams(link.hash.slice(1)).get('search'));
    if (target.closest('.hint-button')) footprints.hints += 1;
    saveFootprints();
  });

  // circling.js sends this for a circle around something that isn't a clue
  document.addEventListener('mark', () => {
    footprints.circled += 1;
    saveFootprints();
  }, true);

  // only the laptops have pages to open
  if (document.querySelector('#search')) {
    window.addEventListener('hashchange', () => {
      rememberPage();
      saveFootprints();
    });
  }

  saveFootprints();
}

// your file is closed once you've solved the last case, playing again doesn't change it
if (!footprints.finished) followPlayer();
