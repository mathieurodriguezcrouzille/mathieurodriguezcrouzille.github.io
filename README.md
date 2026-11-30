# Site personnel — mode d'emploi

Site statique bilingue (FR / EN), sans dépendance ni outil de compilation.

## Structure

| Fichier | Rôle |
|---|---|
| `content.js` | **Tout le contenu du site.** C'est le seul fichier à modifier au quotidien. |
| `index.html` | Squelette de la page (n'a pas besoin d'être modifié). |
| `styles.css` | Mise en forme. La couleur principale se règle avec `--accent`. |
| `script.js` | Affichage, changement de langue, encadrés déroulants. |
| `documents/` | Fichiers PDF : mémoire et CV. |
| `assets/` | `photo.jpg` (portrait 4:5) et `photo-carre.jpg` (aperçu de partage). |

## Mettre à jour le contenu

Chaque texte s'écrit en deux langues :

```js
title: { fr: "Analyste financier", en: "Financial Analyst" }
```

- **Ajouter une expérience** : copier un bloc `{ ... }` de la liste `experience` et le placer en tête (ordre du plus récent au plus ancien).
- **Poste actuel** : `end: null` affiche « Aujourd'hui » / « Present ».
- **Dates** : format `"AAAA-MM"`, par exemple `"2025-09"`.
- **Masquer une section** : `thesis: null`, `ikigai: null` ou `involvement: []`.

## Liens directs par langue

- Version française : `https://mathieurodriguezcrouzille.github.io/?lang=fr`
- Version anglaise : `https://mathieurodriguezcrouzille.github.io/?lang=en`

Sans paramètre, le site suit la langue du navigateur puis garde en mémoire le dernier choix du visiteur.
Liens de partage utiles :
- section mémoire : `https://mathieurodriguezcrouzille.github.io/#memoire`
- PDF du mémoire : `https://mathieurodriguezcrouzille.github.io/documents/memoire-etat-economie-francaise.pdf`

## Mettre à jour le CV

Remplacer `documents/CV-Mathieu-Rodriguez-Crouzille.pdf` par la nouvelle version (même nom de fichier). Pour un CV anglais, ajouter le fichier puis renseigner `cv.en` dans `content.js`.

## Engagements passés

Dans la liste `involvement`, ajouter `past: true` à un engagement terminé : il passe automatiquement dans « Engagements passés ».

## Adresse du site

`https://mathieurodriguezcrouzille.github.io` — en cas de changement d'adresse (nom de domaine), mettre à jour les balises `canonical`, `hreflang` et `og:` en tête de `index.html`.

## Mise en ligne gratuite (GitHub Pages)

1. Créer un compte sur github.com, puis un dépôt public nommé `<identifiant>.github.io`.
2. Y déposer tout le contenu de ce dossier (bouton « Add file » → « Upload files »).
3. Le site est en ligne à l'adresse `https://<identifiant>.github.io` sous quelques minutes.
4. Option : relier un nom de domaine personnel (ex. `prenom-nom.fr`, environ 10 € par an) dans *Settings → Pages*.

## Aperçu en local

Ouvrir `index.html` dans un navigateur.

## Impression / PDF

L'impression du site (Ctrl+P) déplie automatiquement tous les encadrés et masque les boutons.
