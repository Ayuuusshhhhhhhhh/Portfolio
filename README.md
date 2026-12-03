# Ayush Baranwal’s portfolio

A responsive, single-page software engineering portfolio built with React 18, Create React App and plain CSS. It features CivicTrack and STUB, followed by three additional projects, a professional profile, university society experience, skills and contact information.

## Local development

Use Node.js and npm (verified with Node.js 24). From the repository root:

```sh
npm ci
npm start
```

Open http://localhost:3000. The site is static and requires no environment variables, API keys or backend service.

## Checks and production build

```sh
npm run lint
npm test -- --watchAll=false --runInBand
npm run build
```

The production output is `build/`. The project uses JavaScript and has no separate TypeScript check.

## Deployment

For the existing Vercel project, keep the repository root as the root directory, Create React App as the preset, `npm run build` as the build command and `build` as the output directory. The supplied rewrites serve the application for legacy /About, /Project and /Resume visits. On another static host, configure the same paths to serve index.html. Serve assets at their own URLs. Update the canonical and absolute social-image URLs in public/index.html if the production domain changes.

## Content and assets

- `src/data/portfolio.js` stores project descriptions, URLs, skills, society experience and contact details.
- `src/Components/` contains the responsive navigation, hero, project galleries and profile sections. `src/index.css` defines the shared design system and reduced-motion behavior.
- `src/Resume.pdf` is the original supplied PDF. Download and open-in-new-tab links reference the same bundled file.
- `public/media/` contains the copper trefoil illustration, social preview and WebP project captures. CivicTrack and STUB landing images come from the live applications. The citizen and administrator screenshots come from CivicTrack’s documented synthetic demo dataset.
- `public/fonts/` contains self-hosted Latin subsets of Bricolage Grotesque and DM Sans with their licenses.

The contact section opens native email and telephone handlers. Project previews are local images and do not contact third-party services during page load.