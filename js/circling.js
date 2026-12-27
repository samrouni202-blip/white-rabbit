// Circling things by drawing around them with the mouse. Clicking works as well, and it's the only
// way on a phone, because dragging scrolls there.
// The folder and the laptop both use this. An area you can draw in has data-draw, a photo has
// data-photo, and anything you can circle is a button with aria-pressed.

const canDraw = window.matchMedia('(pointer: fine)').matches;
let stroke = null;
let skipClick = false;

/* working out what the circle is around */

function sharedArea(box, rect) {
  const width = Math.min(box.right, rect.right) - Math.max(box.left, rect.left);
  const height = Math.min(box.bottom, rect.bottom) - Math.max(box.top, rect.top);
  return Math.max(0, width) * Math.max(0, height);
}

function findBest(things, score) {
  let best = { thing: null, score: 0 };

  things.forEach((thing) => {
    const thingScore = score(thing);
    if (thingScore > best.score) best = { thing, score: thingScore };
  });

  return best;
}

function circle(button) {
  if (button.getAttribute('aria-pressed') !== 'true') button.click();
}

// for anything in a photo that isn't a clue, saved as mark:left:top:width:height in % of the photo
function addMark(photo, box) {
  const rect = photo.getBoundingClientRect();
  const keepBetween = (value, min, max) => Math.max(min, Math.min(max, value));

  const left = keepBetween(((box.left - rect.left) / rect.width) * 100, 0, 96);
  const top = keepBetween(((box.top - rect.top) / rect.height) * 100, 0, 96);
  const width = keepBetween(((box.right - box.left) / rect.width) * 100, 4, 100 - left);
  const height = keepBetween(((box.bottom - box.top) / rect.height) * 100, 4, 100 - top);

  const mark = ['mark', ...[left, top, width, height].map((number) => number.toFixed(1))].join(':');
  photo.dispatchEvent(new CustomEvent('mark', { detail: mark }));
}

function circleInside(area, box) {
  const photo = area.querySelector('[data-photo]');
  const buttons = [...area.querySelectorAll('[aria-pressed]:not(.photo-mark)')];

  const line = findBest(buttons.filter((button) => !button.closest('[data-photo]')), (button) => {
    const words = button.querySelector('.clue-words') ?? button;
    return sharedArea(box, words.getBoundingClientRect());
  });

  if (photo && sharedArea(box, photo.getBoundingClientRect()) > line.score) {
    // how much of each thing is inside the circle, from 0 to 1
    const spot = findBest(buttons.filter((button) => button.closest('[data-photo]')), (button) => {
      const rect = button.getBoundingClientRect();
      return sharedArea(box, rect) / (rect.width * rect.height);
    });

    if (spot.score > 0.45) {
      circle(spot.thing);
    } else {
      addMark(photo, box);
    }
  } else if (line.thing) {
    circle(line.thing);
  }
}

/* drawing */

function startLine() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'pen-line');
  svg.append(document.createElementNS('http://www.w3.org/2000/svg', 'path'));

  // an open dialog is on top of everything else on the page, so the line has to go inside it
  (stroke.area.closest('dialog') ?? document.body).append(svg);
  return svg;
}

function dropStroke() {
  stroke?.svg?.remove();
  stroke = null;
}

document.addEventListener('pointerdown', (event) => {
  dropStroke();
  skipClick = false;
  if (event.pointerType !== 'mouse' || event.button !== 0) return;

  const area = event.target.closest('[data-draw]');
  if (area) stroke = { area, points: [[event.clientX, event.clientY]], svg: null };
});

document.addEventListener('pointermove', (event) => {
  if (!stroke) return;

  // the mouse was let go outside the window
  if (event.buttons === 0) {
    dropStroke();
    return;
  }

  const [startX, startY] = stroke.points[0];
  const moved = Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY);
  stroke.points.push([event.clientX, event.clientY]);

  // a few pixels is just a shaky click
  if (!stroke.svg && moved < 10) return;

  stroke.svg ??= startLine();
  stroke.svg.firstChild.setAttribute('d', `M${stroke.points.map((point) => point.join(' ')).join('L')}`);
});

document.addEventListener('pointerup', () => {
  if (!stroke) return;

  const { area, points, svg } = stroke;
  dropStroke();
  if (!svg) return;

  const across = points.map(([x]) => x);
  const down = points.map(([, y]) => y);
  circleInside(area, {
    left: Math.min(...across),
    right: Math.max(...across),
    top: Math.min(...down),
    bottom: Math.max(...down),
  });

  // the browser sends a click after this, which would rub it straight back out
  skipClick = true;
  setTimeout(() => { skipClick = false; }, 40);
});

document.addEventListener('pointercancel', dropStroke);

document.addEventListener('click', (event) => {
  if (!skipClick) return;

  skipClick = false;
  event.stopPropagation();
  event.preventDefault();
}, true);

/* marks in photos */

function isMark(name) {
  return name.startsWith('mark:');
}

// draws them again from scratch, under the clues so those stay clickable
function showMarks(photo, marks, makeButton) {
  photo.querySelectorAll('.photo-mark').forEach((button) => button.remove());

  const buttons = marks.map((mark) => {
    const [, left, top, width, height] = mark.split(':');
    const button = makeButton(mark);

    button.type = 'button';
    button.classList.add('photo-mark');
    button.setAttribute('aria-label', 'Something you circled');
    button.setAttribute('aria-pressed', 'true');
    Object.assign(button.style, {
      left: `${left}%`,
      top: `${top}%`,
      width: `${width}%`,
      height: `${height}%`,
    });
    return button;
  });

  photo.querySelector('svg').after(...buttons);
}

document.querySelectorAll('[data-photo]').forEach((photo) => {
  photo.addEventListener('click', (event) => {
    if (event.target.closest('button')) return;

    // a small circle around where you clicked
    const { width, height } = photo.getBoundingClientRect();
    addMark(photo, {
      left: event.clientX - width * 0.06,
      right: event.clientX + width * 0.06,
      top: event.clientY - height * 0.08,
      bottom: event.clientY + height * 0.08,
    });
  });
});


