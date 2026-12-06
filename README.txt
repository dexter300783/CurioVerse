CURIOVERSE — SPLIT CATALOGUE UPDATE

Contents:
- app.js, collection.js, gallery.js, story.js: updated to use the shared catalogue loader
- catalogue.js: new shared loader
- index.html, collections.html, gallery.html, story.html: updated script references
- collection.html: added because the supplied ZIP did not contain the singular collection detail page linked by the site
- data/site.json plus six collection JSON files

INSTALL:
1. Back up your current website folder.
2. Copy the five JavaScript files to the website root, replacing the four existing JS files and adding catalogue.js.
3. Copy the four updated HTML files to the website root, replacing the matching files.
4. Add the new collection.html to the website root.
5. Create a data folder in the website root and copy all seven JSON files into it.
6. Keep styles.css and all assets folders exactly as they are.
7. After confirming the site works, projects.json can be removed from the deployed site. Keep a backup locally until verified.

IMPORTANT:
- The source ZIP supplied contained collections.html (plural) but did not contain collection.html (singular). This package includes a new collection.html because cards and story links use collection.html?id=...
- The six JSON files were split from the supplied projects.json without changing project records or image paths.
- The supplied catalogue currently contains 17 project records: 12 WarPoster and 5 Stories & Imagination. The other four collection catalogues are currently empty arrays and ready for future entries.
- The story entry Deepavali was already marked type "story" in the supplied projects.json and is preserved.
- Run through a local web server or Cloudflare Pages; fetch() will not work when opening index.html directly with file://.
