# Folder structure

```text
portfolio/
├── public/
│   ├── documents/          Portfolio CV and original certificate
│   ├── images/
│   │   ├── brands/         Platform marks
│   │   ├── projects/       Desktop and mobile WebP screenshots
│   │   ├── acpc.webp       Certificate preview
│   │   ├── code-orbit.webp Hero illustration
│   │   └── silk.svg        Scroll-linked light trails
│   ├── monogram.svg
│   └── third-party-notices.txt
├── scripts/                Portable HTML export
├── src/
│   ├── components/         Navigation, scroll scenes, dialogs
│   ├── data/               Profile, skills, projects and experience
│   ├── sections/           Individual portfolio sections
│   ├── styles/             Theme, layout and animation rules
│   ├── App.jsx
│   └── main.jsx
├── tests/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

# Menna El-Sobky · WordPress & E-commerce Developer

This is a front-end-only React portfolio built with Vite. It uses Bootstrap’s standalone grid stylesheet, Lucide icons and a locally bundled variable font. Email, email copy and WhatsApp are direct actions. The site requires no accounts, API keys, environment variables or server-side code.

## Run locally

Use Node.js 22.12 or newer. Node.js 20.19 also works.

```sh
npm ci
npm run dev
```

Open the URL that Vite prints in the terminal.

## Portable HTML preview

Run `npm run standalone` to export `menna-portfolio.html`. The export embeds the app, fonts, images and downloadable PDFs. It opens directly in a modern browser. External project links and WhatsApp still need internet access. Use the regular production build below for hosting so browsers can cache assets and defer image downloads.

## Test and deploy

```sh
npm test
npm run build
npm run preview
```

Publish the contents of `dist/` at the root of a static HTTPS host. The separate deployment ZIP contains these same files. On Vercel or Netlify use the Vite preset, `npm run build` as the build command and `dist` as the output directory. The app uses hash links and needs no route rewrites. Serve files over HTTP or HTTPS so absolute paths and module scripts resolve correctly. Clipboard access requires localhost or HTTPS. The CV, certificate and contact details will be public on a public deployment.

## Editing the site

- Change colors in `src/styles/base.css`. Hero artwork uses `src/styles/hero.css`. The shared scene effects are in `src/styles/motion.css`.
- Edit the section order, email, WhatsApp and PDF paths in `src/data/profile.js`. Keep the basic HTML fallback in `index.html` in sync with the email.
- The role and experience dates follow the CV. The owner supplied the additional details on university app development, landing pages and AI coding tools. The programming contest result and date come from the original certificate.
- The gallery contains 12 projects and 19 external project links, including the supplied subpages. The first six cards include Y&G (YAG & MORE), Al-Bashawry and Sial & Co. The gallery combines the CV, the owner's project links and the CV-linked portfolio. Screenshots and store platforms are separate from claims about work performed. All 23 owner-supplied names appear together in one alphabetical Brands & stores list. The owner supplied the 1,500+ website count. Edit websiteCount in src/data/profile.js to update both the hero and bio. First-person project descriptions reflect documented contributions. Other descriptions cover the website and its content.
- To add a project to `src/data/projects.js`, provide a unique ID and two images called `{id}-desktop.webp` and `{id}-mobile.webp` in `public/images/projects/`. The target sizes are approximately 1170 × 750 and 390 × 505. Descriptions and subpage links are optional. The first six appear immediately. Client credits that match gallery names open previews.

## Motion and accessibility

`Scene.jsx` keeps section anchors in normal document flow. The hook in `useSceneScroll.js` measures untransformed positions on resize and uses passive scrolling with requestAnimationFrame. Short scenes recede behind the next panel. Longer lists remain scrollable. Browsers with View Transitions support use a directional reveal for section links. Other browsers use native anchors. With reduced motion enabled, sections flow normally without animated transitions.

Project and certificate previews use native dialogs with keyboard focus restoration. The gallery, skills and experience controls work with keyboard input. All displayed media and fonts are local. The original site screenshots come from the CV-linked portfolio and public project pages. Platform marks come from Salla, Zid and Simple Icons. Trademarks and screenshots belong to their respective owners. Third-party licenses are included in the build.
