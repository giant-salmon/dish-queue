# Dish Queue

A one-screen podcast player for doing the dishes: one episode at a time, picks up where you paused, installable on a phone.

- `app/` is the whole player, published with GitHub Pages.
- `app/queue.js` holds the queue and the followed shows. Edit it and push; the phone gets the new list the next time the app opens.
- `tools/fetch-feeds.mjs` runs on GitHub every 3 hours and saves the followed shows' latest episodes to `feeds.json`, because some podcast hosts block requests made straight from a web page.

## Install on Android

Open the site in Chrome, then tap **Install Dish Queue as an app** at the bottom of the page (or ⋮ → **Add to home screen** → **Install**).

## Preview locally

```
python -m http.server 8765 --directory app
```
