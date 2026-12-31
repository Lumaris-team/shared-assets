# Présentation de Lumaris

| Fichier | Usage |
| --- | --- |
| `film/` | Film en HTML, sans fond, affiché dans la page |
| `lumaris.m4a` | Bande-son de la version HTML |
| `lumaris.mp4` | Film en 1080p, pour le plein écran |
| `lumaris-mobile.mp4` | Film en 720p, pour le plein écran des petits écrans |
| `affiche.jpg` | Image affichée pendant le chargement de la vidéo |
| `empreinte.txt` | Résumé des sources du film, pour ne le refaire que s'il change |
| `date.txt` | Date de création, pour garder le film le plus récent |

Seul ce README est dans `main`. Les autres fichiers sont rangés dans la branche `film`,
qui ne garde que la dernière version, et sont récupérés avant chaque mise en ligne.

Ces fichiers sont créés par `video-presentation` : `npm run video` refait le film,
`npm run publier` recrée seulement les versions web. Sur GitHub, le workflow
« Présentation » s'en charge. Ne pas les modifier à la main.

Chaque fichier doit peser moins de 25 Mio, la limite de Cloudflare.

Utilisés par la page `/demo` et par l'espace parents de `main-website`.
