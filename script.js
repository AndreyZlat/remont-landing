const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('#site-nav');
const compactLayout = window.matchMedia('(max-width: 52rem)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.hidden = compactLayout.matches && !open;
}

function syncLayout() {
  menuButton.hidden = !compactLayout.matches;
  setMenu(false);
}

syncLayout();
compactLayout.addEventListener('change', syncLayout);

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !compactLayout.matches || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey) return;

  document.querySelector(link.hash).focus({ preventScroll: true });
  setMenu(false);
});

document.querySelector('.header').addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;

  menuButton.focus();
  setMenu(false);
});

const questions = [...document.querySelectorAll('.questions details')];

for (const question of questions) {
  question.addEventListener('toggle', () => {
    if (!question.open) return;

    for (const other of questions) {
      if (other !== question) other.open = false;
    }
  });
}
