(() => {
    const storageKey = 'harrison-portfolio-theme';
    const validPreferences = ['light', 'dark'];
    let preference = 'light';

    try {
        const savedPreference = localStorage.getItem(storageKey);
        if (validPreferences.includes(savedPreference)) {
            preference = savedPreference;
        }
    } catch (error) {
        console.error('Unable to read the saved theme preference.', error);
    }

    document.documentElement.dataset.theme = preference;
})();
