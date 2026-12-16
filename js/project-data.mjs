export const supportedProjectIcons = Object.freeze([
    'ri-checkbox-circle-line',
    'ri-sun-cloudy-line',
    'ri-gamepad-line',
    'ri-book-open-line',
    'ri-truck-line',
    'ri-code-s-slash-fill',
]);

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

export const validateProjects = (data) => {
    if (!data || !Array.isArray(data.projects)) {
        throw new Error('Project content must contain a projects list.');
    }

    if (data.projects.length === 0) {
        throw new Error('Project content must include at least one project.');
    }

    return data.projects.map((project, index) => {
        const item = index + 1;
        const requiredTextFields = ['title', 'category', 'description'];

        if (!project || requiredTextFields.some((field) => typeof project[field] !== 'string' || !project[field].trim())) {
            throw new Error(`Project ${item} is missing a title, category, or description.`);
        }

        if (typeof project.icon !== 'string' || !supportedProjectIcons.includes(project.icon)) {
            throw new Error(`Project ${item} uses an unsupported icon "${project.icon}".`);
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
