import assert from 'node:assert/strict';
import test from 'node:test';
import { validateProjects } from '../js/project-data.mjs';

const validProject = {
    title: 'Portfolio project',
    category: 'Development',
    description: 'A project used to test portfolio content.',
    icon: 'ri-code-s-slash-fill',
    liveUrl: 'https://example.com',
    featured: true,
};

test('accepts a valid project and normalizes an omitted source URL', () => {
    const [project] = validateProjects({ projects: [validProject] });

    assert.equal(project.liveUrl, 'https://example.com/');
    assert.equal(project.sourceUrl, null);
});

test('rejects a project with an icon not supported by the renderer', () => {
    assert.throws(
        () => validateProjects({ projects: [{ ...validProject, icon: 'ri-not-real-line' }] }),
        /unsupported icon "ri-not-real-line"/
    );
});
