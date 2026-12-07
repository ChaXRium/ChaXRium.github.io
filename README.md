# Nova Surfaces website
React + TypeScript + Vite + Tailwind + Framer Motion.

## Commands
- `npm install` then `npm run dev` for local development
- `npm run build` creates `dist/` (also copies `404.html` so deep links work on GitHub Pages)
- `npm run preview` serves the production build

## Editing content
Everything (phone, address, colours, projects, features) is in `src/content.ts`. Images are in `public/img/` as `.webp`.
Anything marked `TODO` or "placeholder" needs real information.

## Enquiry form (required before launch)
1. Get a free access key at https://web3forms.com (enter the business email that should receive enquiries).
2. Locally: copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY`.
3. On GitHub: Settings > Secrets and variables > Actions > New secret named `VITE_WEB3FORMS_KEY`.
Web3Forms keys are designed to be public. Until a key is set, the form tells visitors it is not connected and points them to WhatsApp.

## Deploy
Repo Settings > Pages > Source: **GitHub Actions**. Push to `main`; the workflow builds and publishes to https://chaxrium.github.io/Nova-web/

## Docker
- Development (live reload): `docker compose up dev` then open http://localhost:5173/Nova-web/
- Production preview (nginx): `docker compose up --build prod` then open http://localhost:8080/Nova-web/
- Form key for the prod image: put `VITE_WEB3FORMS_KEY=...` in `.env` before building.
- Stop with Ctrl+C, then `docker compose down`.
