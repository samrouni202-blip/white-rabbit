// Alice shows you around the desk, only the first time you get here.

const guide = document.querySelector('.guide');
const guideTitle = document.querySelector('#guide-title');
const guideText = document.querySelector('#guide-text');
const nameField = document.querySelector('.detective-name');
const nameInput = nameField.querySelector('input');
const guideButtons = document.querySelector('.guide-buttons');
const firstOpenButton = folders[0].querySelector('.open-button');

// same as in desk.css, the folders are in one long column here
const stackedDesk = window.matchMedia('(max-width: 1000px), (max-height: 600px)');
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// the folders land first
const GUIDE_DELAY = 900;

const guideSteps = [
  {
    title: 'This is your desk',
    text: 'I’m Alice. I’ll walk you through your first case. It’s the big folder.',
  },
  {
    title: 'Solve one, unlock the next',
    text: 'Each new case comes with its own photo. More stars means it’s harder. The blacked-out ones aren’t ready yet.',
  },
  {
    title: 'Start here',
    text: 'Open case 01 when you’re ready.',
  },
];

let guideStep = 0;

function showGuideStep(step) {
  const { title, text } = guideSteps[step];
  const isLast = step === guideSteps.length - 1;
  guideStep = step;

  // desk.css uses the number to move the card and darken the other folders
  document.querySelector('.desk').dataset.guide = step + 1;
  guideTitle.textContent = title;
  guideText.textContent = text;
  nameField.hidden = step !== 0;
  guideButtons.hidden = isLast;

  guide.hidden = false;
  guide.focus({ preventScroll: true });
  scrollToStep(step);

  if (isLast) {
    rememberGuide();
  }
}

// on small screens the folder she talks about can be further down the page
function scrollToStep(step) {
  if (!stackedDesk.matches) return;

  const behavior = lessMotion.matches ? 'auto' : 'smooth';

  if (step === 0) {
    window.scrollTo({ top: 0, behavior });
  } else if (step === 1) {
    folders[1].scrollIntoView({ block: 'start', behavior });
  } else {
    firstOpenButton.scrollIntoView({ block: 'center', behavior });
  }
}

function endGuide() {
  delete document.querySelector('.desk').dataset.guide;
  guide.hidden = true;
  firstOpenButton.focus({ preventScroll: true });
  rememberGuide();
}

function rememberGuide() {
  localStorage.setItem('deskGuided', 'yes');
}

nameInput.value = localStorage.getItem('detectiveName') ?? '';
nameInput.addEventListener('input', () => {
  localStorage.setItem('detectiveName', nameInput.value.trim());
});

// it's a form, so pressing enter in the name box works like Next
guide.addEventListener('submit', (event) => {
  event.preventDefault();
  showGuideStep(guideStep + 1);
});

document.querySelector('.skip-guide').addEventListener('click', endGuide);
firstOpenButton.addEventListener('click', rememberGuide);

// folders[0] is case 01, it's only open until you solve it
if (folders[0].classList.contains('open') && !localStorage.getItem('deskGuided')) {
  setTimeout(() => showGuideStep(0), GUIDE_DELAY);
}
