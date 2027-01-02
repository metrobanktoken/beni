(function () {
  const KEY = 'dgr_theme';
  const saved = localStorage.getItem(KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  window.toggleTheme = function () {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(KEY, next);
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = next === 'dark' ? '🌙' : '☀️';
  };
  function initBtn() {
    const btn = document.getElementById('themeBtn');
    if (btn) {
      btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '🌙' : '☀️';
      btn.onclick = window.toggleTheme;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initBtn);
  else initBtn();
})();
