const desk = document.querySelector('.folders');
const folders = [...document.querySelectorAll('.folder')];
const progress = document.querySelector('.progress');

function setUpFolder(folder, i, solvedCount) {
  const solved = i < solvedCount;
  const open = i === solvedCount;

  folder.classList.toggle('solved', solved);
  folder.classList.toggle('open', open);
  folder.classList.toggle('locked', !solved && !open);

  // the cover hides the paper, so keyboards and screen readers should skip it too
  folder.querySelector('.paper').inert = solved;
}

function setUpDesk() {
  // Each case page saves this when it gets solved.
  const solvedCount = Math.min(Number(localStorage.getItem('solvedCases')) || 0, folders.length);
  const seenCount = Number(localStorage.getItem('solvedCasesSeen')) || 0;

  folders.forEach((folder, i) => setUpFolder(folder, i, solvedCount));

  // the case you're on goes first, or the last one when they're all solved
  desk.prepend(folders[solvedCount] ?? folders.at(-1));

  if (solvedCount > 0) {
    progress.textContent = `${solvedCount} of ${folders.length} cases solved`;
  }

  // the folder only closes in front of you the first time
  if (solvedCount > seenCount) {
    folders[solvedCount - 1].classList.add('just-solved');
  }
  localStorage.setItem('solvedCasesSeen', solvedCount);
}

setUpDesk();

// Browsers can bring back an old copy of the desk when you press back.
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    window.location.reload();
  }
});
