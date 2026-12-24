# IBO KINKAY S.A. — Site Web Vitrine

Projet réalisé dans le cadre du cours **Programmation d'applications web 1** (Session 2025-2026) à l'**Université Quisqueya**.

Ce projet reprend le site vitrine d'examen intra pour **IBO KINKAY S.A.** (matériaux de construction, outillage et quincaillerie en Haïti) et l'améliore avec **JavaScript** pour l'examen final.

## Pages du site

- `index.html` — Page d'accueil et présentation générale
- `apropos.html` — Présentation de l'entreprise, succursales et marques distribuées
- `services.html` — Catalogue des 6 grandes familles de produits et services logistiques
- `realisations.html` — Exemples d'applications concrètes des matériaux
- `contact.html` — Coordonnées, horaires, bouton WhatsApp et formulaire de renseignement

## Technologies utilisées

- **HTML5** — Structure sémantique des pages
- **CSS3 & Bootstrap 5** — Mise en page responsive et charte visuelle IBO KINKAY
- **JavaScript (Vanilla)** — Interactivité côté client (`js/script.js`)

## Améliorations JavaScript ajoutées (Examen final)

Toutes les fonctionnalités sont regroupées dans le fichier `js/script.js` :

1. **Bouton « Retour en haut »** (sur toutes les pages) : apparaît automatiquement lorsque l'utilisateur fait défiler la page vers le bas (`window.scrollY > 300`) et permet de remonter en douceur (`window.scrollTo`).
2. **Barre de recherche / filtre en temps réel** (`services.html`) : filtre dynamiquement les 6 catégories de produits à chaque caractère saisi dans le champ de recherche, et affiche un message si aucune catégorie ne correspond.
3. **Validation et résumé dynamique du formulaire** (`contact.html`) : intercepte la soumission avec `preventDefault()`, vérifie que les champs obligatoires sont remplis, et affiche directement sous le formulaire un message d'erreur ou un récapitulatif complet de la demande sans recharger la page.

## Structure du projet

```text
IBO_kinkay-projet_intra/
├── index.html
├── apropos.html
├── services.html
├── realisations.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
└── README.md
```

## Utilisation en local

Ouvrir simplement le fichier `index.html` dans un navigateur web moderne (Chrome, Edge, Firefox, etc.).
