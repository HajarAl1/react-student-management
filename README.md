# Gestion des étudiants – CRUD avec React

Application React qui permet de gérer une liste d'étudiants : ajouter, afficher, modifier et supprimer. Projet réalisé dans le cadre de ma formation en Développement Digital, option Full Stack, à la CMC.

![Capture d'écran de l'application](screenshot.png)

## Fonctionnalités

- Ajouter un étudiant (nom, prénom, filière)
- Afficher les étudiants dans un tableau
- Modifier un étudiant : le formulaire se remplit avec ses informations
- Supprimer un étudiant
- Sélectionner une ligne, puis la modifier ou la supprimer
- Vérification des champs : un étudiant n'est pas ajouté si un champ est vide

## Technologies

- React 19 (composants fonctionnels, `useState`)
- JavaScript (`map`, `filter`)
- Vite

## Structure du code

| Fichier | Rôle |
|---|---|
| `src/main.jsx` | Point d'entrée de l'application |
| `src/App.jsx` | Composant principal |
| `src/Table.jsx` | Formulaire, tableau et opérations CRUD |

## Installation

Prérequis : Node.js et npm.

```bash
git clone https://github.com/HajarAl1/react-student-management.git
cd react-student-management
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (par défaut http://localhost:5173).

## Limites et améliorations possibles

Les données sont gardées en mémoire avec `useState` : elles disparaissent quand la page est actualisée. Prochaines étapes possibles :

- Enregistrer les données avec `localStorage` ou une API
- Ajouter une recherche par nom ou par filière
- Améliorer le design de l'interface

## Auteure

Hajar Alahyane – [github.com/HajarAl1](https://github.com/HajarAl1)
