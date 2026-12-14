# Boniface Simon | Web Developer & Data Analyst

[Visit the portfolio](https://boniface888.github.io/my_portfolio/)

An Astro portfolio featuring web applications and statistical research. The projects page filters case studies by discipline. Each Markdown entry generates a detail page.

## Local development

Use Node.js 22.23.4 or later and npm. Run `npm ci`, then `npm run dev`. Open the local URL with the `/my_portfolio/` base path.

Run `npm run validate` to type-check the source, build the site and verify generated links, assets and social preview images. Use `npm run preview` to review the production build.

## Adding work

Add a Markdown file in `src/content/projects/`. The schema in `src/content.config.ts` defines required fields. Set category to `web` or `statistics`, and use `featured: true` for homepage consideration.

Place assets in `public/` and use the URL helper for repository-relative links. GitHub Actions publishes pushes to main to GitHub Pages.
