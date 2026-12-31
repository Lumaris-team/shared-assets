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

## Development

```sh
npm install
npm run dev
npm run deploy
```
