# GCR Cinema

Application web pour découvrir les films populaires en utilisant l'API The Movie Database (TMDb).

## Description

GCR Cinema est une application simple et intuitive qui affiche les films populaires du moment. Elle utilise l'API TMDb pour récupérer les données des films et les afficher de manière attrayante.

## Fonctionnalités

- Affichage des films populaires
- Interface responsive
- Récupération des données via API TMDb
- Navigation facile entre les films

## Structure du projet

```
gcr/
├── index.html      # Page principale
├── details.html    # Page de détails (film spécifique)
├── main.js         # Logique principale
├── style.css       # Styles de l'application
└── README.md       # Ce fichier
```

## Prérequis

- Un navigateur web moderne
- Une clé API TMDb (obtenue gratuitement sur https://www.themoviedb.org/settings/api)

## Installation

1. Clonez ou téléchargez le projet
2. Créez un fichier `.env` à la racine du projet avec votre clé API TMDb:
   ```
   API_KEY=votre_clé_api_ici
   ```
3. Ouvrez `index.html` dans votre navigateur

## API utilisée

- **TMDb API**: https://www.themoviedb.org/settings/api
- **Documentation**: https://developer.themoviedb.org/docs

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla)
- API REST (TMDb)

## Notes

L'application utilise `fetch()` pour récupérer la clé API depuis un fichier `.env` et interroger l'API TMDb pour obtenir les films populaires.

## Licence

Libre d'utilisation à titre personnel.
