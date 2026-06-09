const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const loader = document.getElementById('page-loader');

const savedTheme = localStorage.getItem('site-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

function applyTheme(theme) {
    html.classList.toggle('dark', theme === 'dark');
    themeToggle.checked = theme === 'dark';
    localStorage.setItem('site-theme', theme);

    if (theme === 'dark') {
        document.querySelector('a.brand img').src =
            'assets/images/cte-icon-w.png';
    } else {
        document.querySelector('a.brand img').src =
            'assets/images/cte-icon.png';
    }
}

themeToggle.addEventListener('change', () => {
    applyTheme(themeToggle.checked ? 'dark' : 'light');
});

window.addEventListener('load', () => {
    applyTheme(initialTheme);
    loader.classList.add('page-loaded');
    setTimeout(() => (loader.style.display = 'none'), 450);
});
