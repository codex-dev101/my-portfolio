const THEME_STORAGE_KEY = 'harrison-portfolio-theme';

export function initializeThemeToggle() {
    const themeToggle = document.querySelector('[data-theme-toggle]');
    let themePreference = document.documentElement.dataset.theme || 'light';

    const applyTheme = () => {
        const nextTheme = themePreference === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = themePreference;

        if (!themeToggle) return;

        themeToggle.setAttribute('aria-checked', String(themePreference === 'dark'));
        themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
        themeToggle.title = `Switch to ${nextTheme} mode`;

        const icon = themeToggle.querySelector('i');
        const label = themeToggle.querySelector('[data-theme-label]');

        if (icon) icon.className = nextTheme === 'light' ? 'ri-sun-line' : 'ri-moon-line';
        if (label) label.textContent = `Switch to ${nextTheme}`;
    };

    themeToggle?.addEventListener('click', () => {
        themePreference = themePreference === 'dark' ? 'light' : 'dark';
        applyTheme();

        try {
            localStorage.setItem(THEME_STORAGE_KEY, themePreference);
        } catch (error) {
            console.error('Unable to save the theme preference.', error);
        }
    });

    applyTheme();
}
