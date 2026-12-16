const projectIcons = new Set([
    'ri-checkbox-circle-line',
    'ri-sun-cloudy-line',
    'ri-gamepad-line',
    'ri-book-open-line',
    'ri-truck-line',
]);

const createElement = (tagName, className, text) => {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
};

const getProjectUrl = (value, label, required = false) => {
    if (!value && !required) {
        return null;
    }

    let url;

    try {
        url = new URL(value);
    } catch {
        throw new Error(`${label} must be a valid absolute URL.`);
    }

    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        throw new Error(`${label} must use HTTP or HTTPS.`);
    }

    return url.href;
};

const validateProjects = (data) => {
    if (!data || !Array.isArray(data.projects)) {
        throw new Error('Project content must contain a projects list.');
    }

    return data.projects.map((project, index) => {
        const item = index + 1;
        const requiredTextFields = ['title', 'category', 'description'];

        if (!project || requiredTextFields.some((field) => typeof project[field] !== 'string' || !project[field].trim())) {
            throw new Error(`Project ${item} is missing a title, category, or description.`);
        }

        if (!projectIcons.has(project.icon)) {
            throw new Error(`Project ${item} has an unsupported icon.`);
        }

        if (typeof project.featured !== 'boolean') {
            throw new Error(`Project ${item} must specify whether it is featured.`);
        }

        return {
            ...project,
            liveUrl: getProjectUrl(project.liveUrl, `Project ${item} live URL`, true),
            sourceUrl: getProjectUrl(project.sourceUrl, `Project ${item} source URL`),
        };
    });
};

const createIcon = (iconName, className) => {
    const icon = createElement('i', `${iconName} ${className}`);
    icon.setAttribute('aria-hidden', 'true');
    return icon;
};

const createExternalLink = (url, className, label, iconName) => {
    const link = createElement('a', className);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(document.createTextNode(label));

    if (iconName) {
        link.append(createIcon(iconName, ''));
    }

    return link;
};

const createFeaturedCard = (project, index) => {
    const card = createElement('article', 'editorial-project-card');
    const art = createElement('div', 'project-art');
    art.setAttribute('aria-hidden', 'true');
    art.append(createElement('span', 'project-art-number', String(index + 1).padStart(2, '0')));
    art.append(createIcon(project.icon, 'project-art-icon'));

    const meta = createElement('div', 'project-card-meta');
    meta.append(createElement('span', '', project.category));
    meta.append(createElement('span', '', String(index + 1).padStart(2, '0')));

    card.append(art);
    card.append(meta);
    card.append(createElement('h3', '', project.title));
    card.append(createElement('p', '', project.description));
    card.append(createExternalLink(project.liveUrl, 'project-card-link', 'View project ', 'ri-arrow-up-right-line'));

    return card;
};

const createPortfolioCard = (project) => {
    const card = createElement('article', 'project-card');
    const details = createElement('div');
    const top = createElement('div', 'project-top');
    top.append(createElement('span', 'project-badge', project.category));

    const icon = createElement('div', 'project-icon');
    icon.append(createIcon(project.icon, ''));
    top.append(icon);
    details.append(top);
    details.append(createElement('h3', 'project-title', project.title));
    details.append(createElement('p', 'project-desc', project.description));
    card.append(details);

    const actions = createElement('div', 'project-actions');
    actions.append(createExternalLink(project.liveUrl, 'project-btn project-btn-primary', 'Live Demo', 'ri-external-link-line'));

    if (project.sourceUrl) {
        actions.append(createExternalLink(project.sourceUrl, 'project-btn project-btn-outline', 'Source Code', 'ri-github-line'));
    }

    card.append(actions);
    return card;
};

const showProjectLoadError = (containers, error) => {
    console.error('Unable to load CMS-managed projects. Showing the saved project cards instead.', error);

    containers.forEach((container) => {
        const notice = createElement(
            'p',
            'project-load-notice',
            'Project updates could not be loaded. Showing the last saved project list.'
        );
        notice.setAttribute('role', 'status');
        container.prepend(notice);
    });
};

const loadProjects = async () => {
    const containers = [...document.querySelectorAll('[data-project-list]')];

    if (containers.length === 0) {
        return;
    }

    try {
        const response = await fetch(new URL('../content/projects.json', import.meta.url));

        if (!response.ok) {
            throw new Error(`Project content request failed with status ${response.status}.`);
        }

        const projects = validateProjects(await response.json());

        containers.forEach((container) => {
            const visibleProjects = container.dataset.projectList === 'featured'
                ? projects.filter((project) => project.featured)
                : projects;
            const createCard = container.dataset.projectList === 'featured'
                ? createFeaturedCard
                : createPortfolioCard;

            container.replaceChildren(...visibleProjects.map(createCard));

            if (visibleProjects.length === 0) {
                const message = createElement('p', 'project-load-notice', 'No projects have been added yet.');
                message.setAttribute('role', 'status');
                container.append(message);
            }
        });
    } catch (error) {
        showProjectLoadError(containers, error);
    }
};

loadProjects();
