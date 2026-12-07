# ChaXRium — Interactive Research Lab

React-powered interactive personal portfolio for Charith Mihidinu Rajapaksha.

## Stack
- React + Vite
- Motion for React (`motion`) for scroll-linked parallax, reveal animations, layout transitions and modals
- Lucide React icons
- Custom responsive CSS
- GitHub Pages deployment with GitHub Actions

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite writes the static production website to `dist/`.

## Deploy to GitHub Pages
The included `.github/workflows/deploy.yml` builds and deploys the site automatically.

1. Push these project files to the repository that publishes `https://chaxrium.github.io/` (normally `ChaXRium.github.io`).
2. In GitHub, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. Push to the `main` branch. The workflow installs packages, runs the Vite build and deploys `dist/`.
5. Check the Actions tab. When the workflow succeeds, visit https://chaxrium.github.io/.

If your default branch is not `main`, update the branch in `.github/workflows/deploy.yml`.

## Interactions
- Scroll progress indicator
- Scroll-linked portrait parallax
- Motion-powered section reveal animations
- Animated orbital research illustration
- Animated project filtering
- Clickable project detail modals
- Keyboard command palette with `Ctrl + K` / `⌘ + K` and `Escape`
- Active navigation section
- Responsive mobile navigation
- Reduced-motion preference support

## Personal details to verify
- Replace the LinkedIn placeholder in `src/main.jsx` with your actual profile URL.
- Add a public contact email if you want direct email contact.
- Verify repository links and project descriptions.
- Update the PRATĪTYA description as your research develops.

Portrait: `public/assets/charith-portrait.webp`.
