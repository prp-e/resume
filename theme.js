const root = document.documentElement;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'resume-theme';
const themes = ['light', 'dark', 'lights-out'];

let preference;
try {
  const savedTheme = window.localStorage.getItem(themeKey);
  if (savedTheme === 'dim') preference = 'lights-out';
  else if (themes.includes(savedTheme)) preference = savedTheme;
} catch {
  // A preference can still be selected for this page.
}

function applyTheme() {
  root.dataset.theme = preference ?? (systemTheme.matches ? 'dark' : 'light');
}

applyTheme();

document.addEventListener('DOMContentLoaded', () => {
  const appearance = document.querySelector('.theme-options');
  const download = document.querySelector('.pdf-action');
  const pdfPath = download.getAttribute('href');
  const language = document.querySelector('.language-switch');

  function updateControls() {
    const theme = root.dataset.theme;
    appearance.querySelector(`input[value="${theme}"]`).checked = true;
    const fileTheme = theme === 'lights-out' ? 'dim' : theme;
    download.href = theme === 'light' ? pdfPath : pdfPath.replace(/\.pdf$/, `-${fileTheme}.pdf`);
    download.download = theme === 'lights-out' ? pdfPath.replace(/\.pdf$/, '-lights-out.pdf') : '';
  }

  updateControls();
  appearance.hidden = false;

  appearance.addEventListener('change', (event) => {
    preference = event.target.value;
    applyTheme();
    updateControls();

    try {
      window.localStorage.setItem(themeKey, preference);
    } catch {
      // The selected theme remains active until the page closes.
    }
  });

  systemTheme.addEventListener('change', () => {
    applyTheme();
    updateControls();
  });

  function preserveSection() {
    const destination = new URL(language.href);
    destination.hash = window.location.hash;
    language.href = destination.href;
  }

  preserveSection();
  window.addEventListener('hashchange', preserveSection);
});
