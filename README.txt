# Tiger Swamp PWA files

## Folder layout
Keep these files beside your existing game HTML file:

- your-game.html (your existing game; ideally rename it to `index.html`)
- manifest.webmanifest
- sw.js
- pwa-register.js
- icons/icon-192.png
- icons/icon-512.png

## Add to your HTML
Copy the contents of `add-to-your-html.txt` into your game HTML:
- Put the three head lines inside `<head>`.
- Put the script line just before `</body>`.

If your game file is not named `index.html`, either rename it to `index.html` or change `start_url` and the `"./"` navigation fallback in `sw.js` to match the actual filename.

## Run and install
A PWA must be served from HTTPS or localhost; opening the HTML directly as a `file://` URL will not enable service workers.
Deploy the folder to an HTTPS host (for example, GitHub Pages) or test locally using a local development server.
Then open the site in a supported browser and use its Install app / Add to Home Screen option.

## Updating the game
When you publish a new version, change `CACHE_NAME` in `sw.js` (for example, `tiger-swamp-v2`) so browsers refresh the cached app shell.

The service worker caches the app shell and same-origin GET resources as they are requested. If the game loads external scripts, fonts, images, or other assets from another domain, those may not be available offline.
