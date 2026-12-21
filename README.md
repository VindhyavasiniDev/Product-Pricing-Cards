# Planify — Responsive SaaS Pricing Cards

A responsive pricing card component with monthly/yearly billing, animated price changes, hover effects, and a Popular ribbon.

## Files
- `index.html` — page structure and plan content
- `style.css` — responsive styling, transitions, hover transforms, ribbons
- `script.js` — monthly/yearly billing toggle

## Run locally
Open `index.html` in your browser. No build tools or dependencies required.

## Deploy with GitHub Pages
1. Create a GitHub repository and upload these files to its root.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Wait for deployment and open the URL shown in the Pages section.

## Customize
Edit the plan names, feature lists, and prices in `index.html`. The `data-monthly` and `data-yearly` attributes on each `.amount` element control the displayed price for each billing cycle.
