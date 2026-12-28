// The case file next to the laptop in case 02. Searching is in laptop.js.

const caseFile = document.querySelector('.case-file');
const searchButton = document.querySelector('#search-button');
const fileButton = document.querySelector('#file-button');

// only matters on small screens, bigger ones always show both
function showFile(show) {
  document.body.classList.toggle('showing-file', show);
  searchButton.setAttribute('aria-pressed', !show);
  fileButton.setAttribute('aria-pressed', show);
  window.scrollTo(0, 0);
}

searchButton.addEventListener('click', () => showFile(false));
fileButton.addEventListener('click', () => showFile(true));

// every link in the file is a search, so go back to the laptop to see it
caseFile.addEventListener('click', (event) => {
  if (event.target.closest('a')) showFile(false);
});
