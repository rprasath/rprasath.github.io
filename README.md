# Prasath Ramasamy’s portfolio

The site presents selected engineering work, career history, and independent projects. The app is built with React and Vite and hosted on GitHub Pages.

- Run `npm install` to install dependencies, then `npm start` to preview at http://localhost:3000.
- Run `npm run build` to generate the production site in `build/`.
- Edit the case studies, principles, career timeline, and practice notes in `src/content.js`. The architecture figures are SVG in `src/Figures.jsx`; layout and type are in `src/styles.css`.
- The previous (v2) design is kept in `Archive/portfolio-v2-2026-12-06`.
- Replace `public/resume.pdf` with the public résumé when it changes. Keep client-identifying details and internal benchmarks in the private career notes.
- Run `npm run deploy` to build and publish the build with `gh-pages`. The custom domain is set in `public/CNAME`.
