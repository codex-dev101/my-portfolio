# Portfolio CMS setup

The editor is available at `/admin/`. It uses Decap CMS with the Decap Turbo GitHub backend, so edits are committed to this repository's `main` branch and trigger the Vercel deployment.

## One-time setup

1. Create a Decap Turbo account and connect the GitHub repository `ilokaharrisonarinze/my-portfolio`.
2. Create a Turbo site for the repository. Add the production Vercel site URL ending in `/admin/` to the site's allowed admin interface URLs.
3. Give your GitHub account access to the Turbo site.
4. Copy the Turbo site ID into `turbo_site_id` in `admin/config.yml`, replacing `REPLACE_WITH_DECAP_TURBO_SITE_ID`.
5. Deploy the change to Vercel, then open the production site at `/admin/` and sign in with Turbo.

The editor currently manages the project cards shown on the homepage and portfolio page. Reorder projects in the editor to change their display order, and use **Show on homepage** to control which ones appear in the featured section.

## Deployment validation

Vercel runs `node scripts/validate-projects.mjs` before publishing the static site. Invalid project data or icon choices that do not match the renderer fail the build, leaving the last successful deployment live. Check the Vercel build log for the validation error, correct the CMS content, and save again.

When adding an icon option, add the same icon to `js/project-data.mjs` and `admin/config.yml`. The validation checks that both lists match.
