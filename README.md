# Menna Elsobky Portfolio

A personal portfolio for Menna Elsobky, a WordPress and e-commerce developer based in Egypt. It covers professional experience, selected projects, services, freelance work, and the 2020 programming contest certificate.

The site uses React, JavaScript, HTML5, CSS3, Bootstrap 5, Bootstrap Icons, and Vite. It builds to static files for hosting and requires no backend.

## Run locally

Install Node.js 22.12 or newer, then run these commands from the project folder.

```sh
npm install
npm run dev
```

Open the address printed by Vite. To check the production build locally, run the following commands and open the preview address.

```sh
npm run build
npm run preview
```

## Update the content

- Edit `src/data/profile.js` to update the introduction, contact links, education, and freelance information. Set `linkedin` or `github` to your profile URL to display either link.
- Edit the files in `src/data/` to update employment history, skills, services, and certificates.
- Replace `public/cv/Menna-Elsobky-CV.pdf` to update the CV across the site.
- Add a certificate PDF and its preview image to `public/certificates/`, then follow the example in `src/data/certificates.js` to add the title, date, and file paths.
- Edit the CSS custom properties in `src/styles/main.css` to change the color palette.

## Add a project

Add an entry to the `projects` array in `src/data/projects.js` with a unique `slug`, `name`, `platform`, `url`, and `description`. Use one of the existing platform names to include the project in that filter. Add `category`, `details`, a `technologies` array, or a `contribution` when those details are confirmed. Set `featured: true` to show the project in the featured area.

Save actual screenshots in `public/images/projects/` as `<slug>-desktop.webp` and, when available, `<slug>-mobile.webp`. Set `image` and `mobileImage` to the paths relative to `public/`. Record each file's `[width, height]` in `imageSize` or `mobileImageSize`. When both image paths are empty, the card shows the project name and platform in place of the screenshot. Use the full project URL when it points to a specific page.

## Deploy

Run `npm run build` to generate `dist/`. The relative base in `vite.config.js` supports deployment in a subdirectory such as a GitHub Pages project path.

| Host | Settings |
| --- | --- |
| GitHub Pages | In the repository's Pages settings, select GitHub Actions as the source. Configure the workflow to run `npm ci` and `npm run build`, upload `dist/` as the Pages artifact, and deploy it. |
| Vercel | Import the repository, select the Vite preset, and use `npm run build` with `dist` as the output directory. |
| Netlify | Import the repository and set the build command to `npm run build` and the publish directory to `dist`. |
| Hostinger | Upload the contents of `dist/` to `public_html/` or to the folder where you want the portfolio served. |
