(() => {
  const searchInput = document.getElementById('search-input');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const rows = [...document.querySelectorAll('.service-row')];
  const emptyState = document.getElementById('empty-state');
  const feedTitle = document.getElementById('feed-title');
  const clock = document.getElementById('clock');
  const today = document.getElementById('today');
  const favoriteCount = document.getElementById('favorite-count');
  const themeToggle = document.getElementById('theme-toggle');
  const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const FAVORITES_KEY = 'funsaude-portal-favorites';
  const THEME_KEY = 'funsaude-portal-theme';
  let activeFilter = 'Todos';

  function read(key, fallback) {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* armazenamento indisponível */ }
  }
  let favorites = read(FAVORITES_KEY, []);

  function updateFavorites() {
    rows.forEach(row => {
      const button = row.querySelector('.favorite-button');
      if (!button) return;
      const selected = favorites.includes(row.dataset.id);
      button.classList.toggle('is-favorite', selected);
      button.setAttribute('aria-pressed', String(selected));
      button.textContent = selected ? '★' : '☆';
    });
    favoriteCount.textContent = String(favorites.length).padStart(2, '0');
  }

  function updateRows() {
    const term = searchInput.value.trim().toLocaleLowerCase('pt-BR');
    let visible = 0;
    rows.forEach(row => {
      const categoryMatch = activeFilter === 'Todos' ||
        (activeFilter === 'Favoritos' ? favorites.includes(row.dataset.id) : row.dataset.category === activeFilter);
      const content = `${row.dataset.search || ''} ${row.innerText}`.toLocaleLowerCase('pt-BR');
      const show = categoryMatch && (!term || content.includes(term));
      row.hidden = !show;
      if (show) visible++;
    });
    emptyState.hidden = visible !== 0;
  }

  const titles = {
    Todos: 'Acesso rápido', Sistemas: 'Sistemas', Institucional: 'Institucional',
    'Publicações oficiais': 'Publicações oficiais', Favoritos: 'Seus favoritos'
  };
  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    feedTitle.textContent = titles[activeFilter] || 'Acesso rápido';
    updateRows();
  }));

  document.querySelectorAll('.favorite-button').forEach(button => button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    const id = button.closest('.service-row').dataset.id;
    favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    write(FAVORITES_KEY, favorites);
    updateFavorites();
    updateRows();
  }));

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const label = theme === 'dark' ? 'Tema claro' : 'Tema escuro';
    themeLabel.textContent = label;
    themeToggle.setAttribute('aria-label', label);
    mobileThemeToggle.setAttribute('aria-label', label);
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#151615' : '#f7f7f5';
  }
  const savedTheme = (() => { try { return localStorage.getItem(THEME_KEY); } catch { return null; } })();
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(savedTheme || systemTheme);
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* armazenamento indisponível */ }
  }
  themeToggle.addEventListener('click', toggleTheme);
  mobileThemeToggle.addEventListener('click', toggleTheme);

  function updateDateTime() {
    const now = new Date();
    clock.textContent = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(now);
    today.textContent = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }).format(now);
  }
  searchInput.addEventListener('input', updateRows);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault(); searchInput.focus();
    }
    if (event.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = ''; updateRows(); searchInput.blur();
    }
  });
  updateFavorites(); updateRows(); updateDateTime();
  window.setInterval(updateDateTime, 1000);
})();
