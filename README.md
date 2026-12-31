# Shared Assets

Centralized static assets for Lumaris applications. The Worker serves files from
`src/assets` through Cloudflare Workers Static Assets.

## URLs

- Logos: `https://shared-assets.lumaris.fr.eu.org/logo/`
- Icons: `https://shared-assets.lumaris.fr.eu.org/icons/`
- Presentation film: `https://shared-assets.lumaris.fr.eu.org/presentation/`

Consumers must use the absolute Worker URL above instead of copying these files
into their own frontend bundles.

## Presentation film

The film's source lives in `video-presentation`, outside `src/assets`, so it is
never served publicly. It needs `main-website` next to this repository.

```sh
cd video-presentation
npm install
npm run video    # redraw the film, then create the web versions
npm run publier  # only recreate the web versions
```

The site shows the HTML version (`presentation/film/`) inside the page and the
MP4 in full screen, both at the same position.

The generated files are not in `main`. They live in the `film` branch, which has a
single commit replaced by each new film, so old videos do not pile up. Never merge
that branch. `wrangler deploy` gets the film from it before uploading (or run
`npm run film`), and keeps the local one when it is more recent.

The `Présentation` workflow retakes the screenshots and rebuilds everything after
each push here or on `main-website`, and updates `film` only when the film changed. It
needs `PRESENTATION_TOKEN` in `main-website`: a fine-grained token limited to this
repository, with `Contents: Read and write`.

## Development

```sh
npm install
npm run dev
npm run deploy
```
