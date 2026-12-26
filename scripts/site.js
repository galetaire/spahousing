// Shared helpers used by every page of the Spain Housing Observatory.

// ---------------------------------------------------------------------------
// Data sources
// ---------------------------------------------------------------------------

const SPAIN_STATS_CSV =
  'https://raw.githubusercontent.com/galetaire/spahousing/main/public/docs/spain_stats_csv.csv';
const SPAIN_STATS_QUARTERLY_CSV =
  'https://raw.githubusercontent.com/galetaire/spahousing/refs/heads/main/public/docs/spain_stats_quarterly.csv';

const csvRequests = {};

/**
 * Loads a CSV file with d3, downloading each file only once per page.
 * Every chart that asks for the same file shares the same request.
 * @param {string} url
 * @returns {Promise<Array<object>>} the parsed rows
 */
function loadCsv(url) {
  if (!csvRequests[url]) {
    csvRequests[url] = d3.csv(url);
  }
  return csvRequests[url];
}

// ---------------------------------------------------------------------------
// Languages
// ---------------------------------------------------------------------------

const LANGUAGES = {
  en: { name: 'English', folder: '/' },
  es: { name: 'Español', folder: '/es/' },
  ca: { name: 'Català', folder: '/ca/' },
};

// Pages in posts/ that are not translated into every language.
// Update this list when a translation is added; all other pages exist in the three languages.
const PARTIAL_TRANSLATIONS = {
  buildingcost: ['en', 'es'],
  housescarcity: ['en', 'es'],
  landprice: ['en', 'es'],
  othersources: ['en'],
  papindex: ['en', 'es'],
  realprice: ['en', 'es'],
  stocknotes: ['en', 'es'],
};

function currentLanguage() {
  const path = window.location.pathname;
  if (path.includes('/es/')) return 'es';
  if (path.includes('/ca/')) return 'ca';
  return 'en';
}

/** Name of the current page, without folder or extension (e.g. 'price'). */
function currentPageName() {
  return window.location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
}

/** Address of the current page in another language. */
function translatedUrl(lang) {
  const { folder } = LANGUAGES[lang];
  let page = currentPageName();
  if (page === 'methodology' || page === 'metodologia') {
    page = lang === 'en' ? 'methodology' : 'metodologia';
  }
  const section = window.location.pathname.includes('/posts/') ? 'posts/' : '';
  return `${folder}${section}${page}.html`;
}

/** Creates the EN / ES / CA links, with the current language marked. */
function createLanguageLinks() {
  const available = PARTIAL_TRANSLATIONS[currentPageName()] || Object.keys(LANGUAGES);
  if (available.length < 2) return [];

  return available.map(lang => {
    const link = document.createElement('a');
    link.textContent = lang.toUpperCase();
    link.href = translatedUrl(lang);
    link.lang = lang;
    link.hreflang = lang;
    link.title = LANGUAGES[lang].name;
    if (lang === currentLanguage()) link.setAttribute('aria-current', 'true');
    return link;
  });
}

// ---------------------------------------------------------------------------
// Light / dark mode
// ---------------------------------------------------------------------------

// The visitor's choice is remembered; until they choose, the system setting is used.
const THEME_STORAGE_KEY = 'theme';
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

// Toggle button label in each language: [switch to dark, switch to light].
const THEME_TOGGLE_LABELS = {
  en: ['Switch to dark mode', 'Switch to light mode'],
  es: ['Cambiar a modo oscuro', 'Cambiar a modo claro'],
  ca: ['Canvia a mode fosc', 'Canvia a mode clar'],
};

function savedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (e) {
    return null; // storage blocked (e.g. private browsing)
  }
}

function currentTheme() {
  return document.documentElement.dataset.theme;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    const isDark = theme === 'dark';
    const label = THEME_TOGGLE_LABELS[currentLanguage()][isDark ? 1 : 0];
    toggle.title = label;
    toggle.setAttribute('aria-label', label);
  }
}

function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (e) {
    // storage blocked: the choice lasts for this page only
  }
  applyTheme(next);
}

// Runs while the <head> loads, before the page is drawn, so there is no flash of the wrong theme.
applyTheme(savedTheme() || (systemPrefersDark.matches ? 'dark' : 'light'));

// Follow changes to the system setting until the visitor makes their own choice.
systemPrefersDark.addEventListener('change', event => {
  if (!savedTheme()) applyTheme(event.matches ? 'dark' : 'light');
});

function createThemeToggle() {
  const icon = document.createElement('span');
  icon.className = 'menu-icon icon-theme'; // moon or sun, set in style.css

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'theme-toggle';
  toggle.append(icon);
  toggle.addEventListener('click', toggleTheme);
  return toggle;
}

// ---------------------------------------------------------------------------
// Page setup
// ---------------------------------------------------------------------------

/** Adds the language links and the light/dark toggle at the end of the menu row. */
function addPageControls() {
  const controls = document.createElement('div');
  controls.className = 'page-controls';
  controls.append(...createLanguageLinks(), createThemeToggle());
  document.querySelector('.navbar').append(controls);
  applyTheme(currentTheme()); // set the toggle's label
}

document.addEventListener('DOMContentLoaded', () => {
  addPageControls();

  const year = new Date().getFullYear();
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = year;
  });
});
