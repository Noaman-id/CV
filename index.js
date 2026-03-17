const THEME_KEY = 'cv-theme';
const themeToggle = document.getElementById('themeToggle');

function setTheme(theme) {
  document.documentElement.classList.toggle('theme-light', theme === 'light');
  const icon = theme === 'light' ? '☀️' : '🌙';
  const label = theme === 'light' ? 'Mode clair activé' : 'Mode sombre activé';
  const iconEl = themeToggle?.querySelector('.theme-icon');

  if (iconEl) iconEl.textContent = icon;
  if (themeToggle) themeToggle.setAttribute('aria-label', `${label}. Clique pour changer.`);

  localStorage.setItem(THEME_KEY, theme);
}

function initTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)').matches;
  const theme = stored || (prefersLight ? 'light' : 'dark');
  setTheme(theme);
}

function toggleTheme() {
  const isLight = document.documentElement.classList.contains('theme-light');
  setTheme(isLight ? 'dark' : 'light');
}

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

initTheme();
