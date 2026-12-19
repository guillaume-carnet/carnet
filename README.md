# Carnet protéine

Appli web (PWA) hébergée sur GitHub Pages.

- `index.html` : structure de la page, icônes et manifeste intégrés
- `style.css` : mise en page
- `app.js` : code de l'appli
- `recettes.js` : étapes et astuces des recettes
- `scan.js` : scanner de codes-barres (utilise `zxing.min.js`)
- `sw.js` : cache hors ligne

Nouvelle version : augmenter le même numéro dans `index.html` (`?v=N` sur style, recettes, app, scan) et dans `app.js` (`const APPV=N`). La version s'affiche sur la tuile Actualiser du menu Plus.
