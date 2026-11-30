import { initializeContact } from './contact.js';
import { initializeImageLightbox } from './lightbox.js';
import { initializeNavigation, updateCopyrightYear } from './navigation.js';
import { initializeThemeToggle } from './theme-toggle.js';

const initializePortfolio = () => {
    initializeThemeToggle();
    initializeNavigation();
    updateCopyrightYear();
    initializeContact();
    initializeImageLightbox();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePortfolio, { once: true });
} else {
    initializePortfolio();
}
