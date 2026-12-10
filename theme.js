const root = document.documentElement;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'resume-theme';

let preference;
try {
  const savedTheme = window.localStorage.getItem(themeKey);
  if (savedTheme === 'light' || savedTheme === 'dark') preference = savedTheme;
} catch {
  // The toggle still works for the current page if storage is unavailable.
}

function applyTheme() {
  root.dataset.theme = preference ?? (systemTheme.matches ? 'dark' : 'light');
}

applyTheme();

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');

  function updateToggle() {
    toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  }

  updateToggle();
  toggle.hidden = false;

  toggle.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    updateToggle();

    try {
      window.localStorage.setItem(themeKey, preference);
    } catch {
      // The selected theme remains active until the page closes.
    }
  });

  systemTheme.addEventListener('change', () => {
    applyTheme();
    updateToggle();
  });
});
