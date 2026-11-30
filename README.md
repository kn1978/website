# Bokeh Frames Photography: static site

**Deploy:** push to a GitHub repo, then Settings > Pages > deploy from `main` / root. All paths are relative, so it works at `user.github.io/repo` and on a custom domain (add a `CNAME` file containing `bokehframesphotography.com`).

**Form:** create a free key at web3forms.com and replace `YOUR_ACCESS_KEY` in `index.html`.

**Swap placeholders for your photos:**
1. Add images as `portfolio/<category>/<album>/01.webp ... 12.webp` (categories: weddings, events, birthdays, interiors; albums: album-1, album-2). Keep 10-15 per album.
2. In `portfolioData.js`, add the album to `LOCAL` with its photo count, e.g. `const LOCAL = {"weddings/album-1": 12};`.
3. To change titles, cities or descriptions, edit the `ALBUMS` array in the same file.

The placeholder pool reuses a few Unsplash images, so repeats are expected until you add real photos.

**Reviews:** paste your Featurable widget ID into `reviews.js` (`YOUR_FEATURABLE_WIDGET_ID`).
