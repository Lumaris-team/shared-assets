# Présentation de Lumaris

| Fichier | Usage |
| --- | --- |
| `lumaris.mp4` | Film en 1080p |
| `lumaris-mobile.mp4` | Film en 720p, pour les petits écrans |
| `affiche.jpg` | Image affichée avant la lecture |

Ces fichiers sont créés par `video-presentation` : `npm run video` refait le film,
`npm run publier` recrée seulement les versions web. Ne pas les modifier à la main.

Chaque fichier doit peser moins de 25 Mio, la limite de Cloudflare.

Utilisés par la page `/demo` et par l'espace parents de `main-website`.
