# Social Media Link Hub

A responsive, dark-themed social profile page with configurable links and a QR code generated from the current page URL.


## Customize

Open `script.js` and edit the `profile` object:

- `brandName`, `shortName`, `tagline`, `footer`
- each link's `label`, `icon`, and `url`
- remove any link objects you don't need

Replace all sample URLs before publishing.

## Run locally

Open `index.html` in your browser. For best results, use VS Code Live Server.


## Deploy free with GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your `main` branch and `/ (root)` folder, then Save.
5. Wait for GitHub Pages to publish. Your page URL will look like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.
6. Open the hosted URL on your phone and test every link and QR code.
7. Print the QR only after the page is hosted and tested.

The QR generator script is loaded from cdnjs, so an internet connection is required for QR generation.
