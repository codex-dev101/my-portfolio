export function initializeNavigation() {
    const header = document.getElementById('header');
    const handleScroll = () => {
        if (window.scrollY > 20) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navIcon = document.getElementById('nav-icon');

    const openMenu = () => {
        navMenu?.classList.add('active');
        navToggle?.setAttribute('aria-expanded', 'true');
        if (navIcon) navIcon.className = 'ri-close-line';
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        navMenu?.classList.remove('active');
        navToggle?.setAttribute('aria-expanded', 'false');
        if (navIcon) navIcon.className = 'ri-menu-4-line';
        document.body.style.overflow = '';
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            if (navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        document.addEventListener('click', (event) => {
            if (
                navMenu.classList.contains('active') &&
                !navMenu.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });
    }

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach((link) => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        } else if (!link.classList.contains('email-trigger')) {
            link.classList.remove('active');
        }
    });
}

export function updateCopyrightYear() {
    const copyrightYear = document.getElementById('copyright-year');
    if (copyrightYear) {
        copyrightYear.textContent = String(new Date().getFullYear());
    }
}
