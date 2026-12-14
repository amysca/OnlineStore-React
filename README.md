# OnlineStore - Application e-commerce

![Logo OnlineStore](public/Logo.png)

## Présentation du projet

OnlineStore est une application web de commerce électronique développée dans le cadre de ma formation en Techniques de l'informatique.

Elle permet aux utilisateurs de consulter des produits, de gérer leur panier et de simuler un paiement à travers une interface moderne et intuitive.

## Technologies utilisées

- React JS
- JavaScript
- HTML5
- SCSS
- Firebase Authentication
- FakeStore API
- JSON Server
- Axios
- React Router DOM
- Git et GitHub

## Fonctionnalités

- Inscription et connexion des utilisateurs
- Déconnexion
- Protection des routes
- Affichage des produits avec Flexbox et Carousel
- Filtrage des produits par catégorie
- Tri des produits par prix croissant et décroissant
- Consultation des détails d'un produit
- Ajout et suppression des produits du panier
- Gestion du panier par utilisateur
- Calcul automatique du montant total
- Formulaire de livraison
- Choix du mode de paiement
- Simulation de paiement par carte bancaire ou PayPal

## Installation et lancement

### Cloner le projet

```bash
git clone https://github.com/amysca/OnlineStore-React.git
cd OnlineStore-React
```

### Installer les dépendances

```bash
npm install
```

### Préparer la base de données locale

Créer le fichier `src/assets/bd.json` avec le contenu suivant :

```json
{
    "cart": []
}
```

### Lancer JSON Server

```bash
npm run server
```

### Lancer l'application

Dans un deuxième terminal :

```bash
npm start
```

L'application est accessible à l'adresse :
http://localhost:3000

## Architecture du projet

```text
src/
├── assets/
├── components/
├── pages/
├── styles/
├── App.js
├── Home.js
├── firebaseConfig.js
└── index.js
```

## Paiement

Le système de paiement est une simulation.
Aucune transaction bancaire réelle n'est effectuée.

## Compétences développées

- Développement d'interfaces web
- Consommation d'API REST
- Authentification avec Firebase
- Gestion des états avec React Hooks
- Navigation et protection des routes
- Gestion des données avec JSON Server
- Gestion de versions avec Git

## Auteur

**AMY CISSE**

Étudiante en Techniques de l'informatique.

GitHub : [amysca](https://github.com/amysca)
