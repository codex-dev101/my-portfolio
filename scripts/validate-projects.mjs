import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { supportedProjectIcons, validateProjects } from '../js/project-data.mjs';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const projectFile = process.argv[2]
    ? pathToFileURL(resolve(repoRoot, process.argv[2]))
    : new URL('../content/projects.json', import.meta.url);
const configFile = new URL('../admin/config.yml', import.meta.url);

const readText = async (fileUrl, label) => {
    try {
        return await readFile(fileUrl, 'utf8');
    } catch (error) {
        throw new Error(`Could not read ${label}: ${error.message}`);
    }
};

const main = async () => {
    const [projectSource, configSource] = await Promise.all([
        readText(projectFile, 'project content'),
        readText(configFile, 'CMS configuration'),
    ]);

    let projectData;

    try {
        projectData = JSON.parse(projectSource);
    } catch (error) {
        throw new Error(`Project content is not valid JSON: ${error.message}`);
    }

    const projects = validateProjects(projectData);
    const configuredIcons = [...configSource.matchAll(/^\s+value:\s*(ri-[a-z0-9-]+)\s*$/gm)]
        .map((match) => match[1]);
    const supportedIcons = new Set(supportedProjectIcons);
    const configuredIconSet = new Set(configuredIcons);
    const missingOptions = supportedProjectIcons.filter((icon) => !configuredIconSet.has(icon));
    const unsupportedOptions = configuredIcons.filter((icon) => !supportedIcons.has(icon));
    const hasDuplicateOptions = configuredIcons.length !== configuredIconSet.size;

    if (missingOptions.length || unsupportedOptions.length || hasDuplicateOptions) {
        const details = [];

        if (missingOptions.length) {
            details.push(`Missing in admin/config.yml: ${missingOptions.join(', ')}`);
        }

        if (unsupportedOptions.length) {
            details.push(`Not supported by js/project-data.mjs: ${unsupportedOptions.join(', ')}`);
        }

        if (hasDuplicateOptions) {
            details.push('Duplicate icon options found in admin/config.yml.');
        }

        throw new Error(`CMS icon choices do not match the renderer. ${details.join(' ')}`);
    }

    console.log(`Validated ${projects.length} projects and ${configuredIcons.length} CMS icon choices.`);
};

main().catch((error) => {
    console.error(`Deployment validation failed: ${error.message}`);
    process.exitCode = 1;
});
