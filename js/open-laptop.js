// The laptop opening on the table, then the laptop page. Both cases use this.
// The movement is in open-laptop.css.

const OPENING_TIME = 1000;

const table = document.querySelector('.table');
const laptop = document.querySelector('.object--laptop');

// what's under the lid, and the screen that comes up behind it
const laptopInside = `
  <span class="laptop-inside" aria-hidden="true">
    <svg viewBox="0 0 200 120">
      <path class="laptop-keys" d="M2 7H190M5 21H193M2 35H190M5 49H193" />
      <path d="M50 58h96v10H50z" fill="#1c201c" />
      <path d="M66 78h66v36H66z" fill="#616361" />
    </svg>
    <span class="laptop-screen">burrow</span>
  </span>
`;

// on a phone held sideways the screen would open above what you can see
function makeRoom() {
  const { top, height } = laptop.getBoundingClientRect();
  const screenTop = top - height * 0.62 - 70; // 70 is the top bar and a bit of space

  if (screenTop < 0) window.scrollBy({ top: screenTop, behavior: 'smooth' });
}

function openLaptop(page) {
  if (table.classList.contains('opening-laptop')) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.location.href = page;
    return;
  }

  laptop.insertAdjacentHTML('afterbegin', laptopInside);
  table.classList.add('opening-laptop');
  makeRoom();
  setTimeout(() => { window.location.href = page; }, OPENING_TIME);
}

// the back button can bring this page back just as it was, so close the laptop again
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;

  table.classList.remove('opening-laptop');
  laptop.querySelector('.laptop-inside')?.remove();
});
