function login() {
    const input = document.getElementById('username-input');
    const name = input.value.trim();
    if (!name) {
      input.style.borderColor = 'var(--accent)';
      input.focus();
      setTimeout(() => input.style.borderColor = '', 1000);
      return;
    }
    setCookie('username', name, 3600);
    showWelcome(name);
}

function logout() {
    deleteCookie('username');
    document.getElementById('welcome-box').classList.remove('show');
    document.getElementById('logout-btn-wrap').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('username-input').value = '';
}

function setCookie(name, value, seconds) {
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${seconds}; path=/`;
}

function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let c of cookies) {
      const [k, v] = c.split('=');
      if (k === name) return decodeURIComponent(v);
    }
    return null;
}

  function deleteCookie(name) {
    document.cookie = `${name}=; max-age=0; path=/`;
  }

function showWelcome(name) {
    document.getElementById('welcome-name').textContent = `Hello, ${name}!`;
    document.getElementById('avatar-letter').textContent = name[0].toUpperCase();
    document.getElementById('welcome-box').classList.add('show');
    document.getElementById('logout-btn-wrap').style.display = 'block';
    document.getElementById('login-form').style.display = 'none';
}

function toggleDark() {
    const isDark = document.getElementById('dark-toggle').checked;
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function applyTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    document.getElementById('dark-toggle').checked = isDark;
    document.getElementById('theme-icon').textContent = isDark ? '🌙' : '☀️';
    document.getElementById('theme-status').textContent = isDark ? 'Currently: Dark Mode' : 'Currently: Light Mode';
    document.getElementById('theme-toggle-label').textContent = isDark ? 'Dark Mode' : 'Light Mode';
}
function updateCounter() {
    let visits = parseInt(sessionStorage.getItem('visits') || '0') + 1;
    sessionStorage.setItem('visits', visits);
    document.getElementById('counter').textContent = visits;

    // progress bar: max 10 visits = 100%
    const pct = Math.min((visits / 10) * 100, 100);
    document.getElementById('progress-fill').style.width = pct + '%';
}
(function init() {
    // Cookie: check if logged in
    const saved = getCookie('username');
    if (saved) showWelcome(saved);

    // localStorage: apply saved theme
    const theme = localStorage.getItem('theme');
    applyTheme(theme === 'dark');

    // sessionStorage: count visit
    updateCounter();
})();