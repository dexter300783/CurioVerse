# CurioVerse — Sprint 1
**A Universe of Curiosities**

A responsive, static digital-museum website foundation for Cloudflare Pages.

## Included
- Cinematic homepage with featured WarPoster exhibition carousel
- Collections page with six artwork-led collection covers
- Generic collection exhibition page (`collection.html?id=...`)
- Gallery page with live text search and collection filter
- About page
- Central `projects.json` catalogue
- Responsive navigation and reduced-motion support
- Six custom SVG collection covers

## Important note about the seven WarPoster images
The seven battle poster records are included in `projects.json`, but the original poster image files were not available in the files supplied for this build. They are therefore marked `status: "asset_pending"` and shown as placeholders. Add the matching PNG files to `assets/posters/`, then remove the `status` property from each record to activate its artwork preview and download link.

Expected filenames:
- `second-battle-of-tarain.png`
- `first-battle-of-panipat.png`
- `battle-of-haldighati.png`
- `battle-of-hydaspes.png`
- `third-battle-of-panipat.png`
- `battle-of-plassey.png`
- `battle-of-khanwa.png`

## Add a new creation
1. Copy the image into a suitable folder under `assets/` (for example `assets/posters/`).
2. Add a project object to the `projects` array in `projects.json`:
```json
{
  "id": "my-new-work",
  "collection": "warposter",
  "title": "My New Work",
  "date": "December 2026",
  "type": "image",
  "file": "assets/posters/my-new-work.png",
  "description": "A short description of the work."
}
```
3. Ensure the `collection` value matches an existing collection `id`.
4. Save and refresh. No HTML edits are required.

To add a collection, add an object to the `collections` array and create a cover image in `assets/covers/`. There is no hard-coded item cap.

## Preview locally
Do not open `index.html` by double-clicking it because the browser may block `fetch()` requests to `projects.json`.
- VS Code: install/use Live Server and open `index.html`.
- Python: from this folder run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages
1. Push the contents of this folder to a GitHub repository.
2. Create a Cloudflare Pages project and connect the repository.
3. For this static site, use no build command and set the build output directory to `/` (repository root).
4. Deploy.

## Sprint 1 scope
Sprint 1 establishes the visual identity, navigation, collections, catalogue-driven content and gallery search/filter. Individual project detail pages, advanced sorting, full-screen viewer, video gallery and admin dashboard are planned for later sprints.


## Homepage artwork update
The homepage now loads actual poster PNGs from `projects.json`:
- Featured WarPoster exhibition: carousel cycles through every WarPoster entry.
- Recently Added: displays the four most recently listed projects (last four entries in `projects.json`).
- The WarPoster count is calculated from the catalogue.
- Poster images are shown without cropping.

All 12 poster PNGs are included in `assets/posters/`. The JSON catalogue has been validated and every listed artwork path resolves to a file. When adding a new project, place its image in `assets/`, add its record to `projects.json`, and put the newest record at the end of the `projects` array so it appears in Recently Added.
