# Draft Legacy

Football career simulator prepared for GitHub Pages.

## Structure
- `index.html` — game entry point
- `css/style.css` — interface
- `js/game.js` — game logic
- `data/clubs.json` — expandable club database
- `assets/` — future logos/images
- `.github/workflows/pages.yml` — automatic deployment

## GitHub Pages
1. Create a GitHub repository named `draft-legacy`.
2. Upload these files/folders.
3. Go to **Settings → Pages**.
4. Select **GitHub Actions**.
5. Push to `main`.
6. GitHub will publish the game and automatically redeploy future updates.

## Local testing
Open `index.html`, or run:
`python -m http.server 8000`
