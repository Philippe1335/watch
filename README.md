# 🎬 QuoiÉcouter

Une application web qui t'aide à trouver quoi écouter quand tu ne sais pas quoi choisir.

## Comment ça marche

1. **Dis-nous ton humeur du moment** — envie de rire, de pleurer, d'avoir des frissons, de relaxer, etc.
2. **Affine si tu veux** — film ou série, et coche les plateformes auxquelles tu es abonné·e.
3. **Reçois 3 suggestions** adaptées à ton humeur, avec pour chacune :
   - le synopsis, l'année, la durée et les genres;
   - **les plateformes de streaming où le titre est disponible** (Netflix, Prime Video, Disney+, Apple TV+, Crave, Paramount+).
4. Pas convaincu·e ? Clique sur **🎲 D'autres suggestions** pour brasser de nouveau.

## Lancer l'application

Aucune installation requise — c'est une application 100 % HTML/CSS/JavaScript, sans dépendances.

Ouvre simplement `index.html` dans ton navigateur, ou lance un petit serveur local :

```bash
python3 -m http.server 8000
# puis ouvre http://localhost:8000
```

## Structure du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `styles.css` | Apparence (thème sombre cinéma) |
| `data.js` | Catalogue des titres : humeurs, genres, plateformes |
| `app.js` | Logique : filtres, sélection aléatoire, affichage |

## Ajouter des titres

Ajoute simplement une entrée dans le tableau `CATALOGUE` de `data.js` :

```js
{
  titre: "Mon film",
  type: "film",            // "film" ou "serie"
  annee: 2024,
  duree: "1 h 45",
  genres: ["Comédie"],
  humeurs: ["rire"],       // ids définis dans HUMEURS
  plateformes: ["netflix"],// ids définis dans PLATEFORMES
  synopsis: "…",
}
```

> ⚠️ La disponibilité sur les plateformes est indicative et peut varier selon la région. Pour des données en temps réel, une intégration avec une API comme [TMDB](https://www.themoviedb.org/) (qui fournit les « watch providers ») serait l'étape suivante.
