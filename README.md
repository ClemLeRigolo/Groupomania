---
title: Projet React 
author:  
- L'inégalable duo: Hippolyte Bergeon & Clément Correnoz
--- 

## Partie Backend

```javascript
fetch('<BACKEND>/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    // Ajoutez les données nécessaires pour la requête de connexion, par exemple :
    username: 'your_username',
    password: 'your_password'
  })
})
  .then(response => response.json())
  .then(data => {
    // Le token d'accès est disponible dans la réponse
    const accessToken = data.accessToken;
    // Utilisez le token d'accès selon vos besoins
    // ...
  })
  .catch(error => {
    console.error('Erreur lors de la récupération du token d\'accès:', error);
  });
  ```

## Cahier des charges

Ici vous décrivez les fonctionnalités souhaitées et celles effectivement mises en oeuvre. Avec un diagramme UML des cas d'usage et des maquettes des vues souhaitées et des captures d'écran de ce qui a été réalisé.

### Cas d'usage

```plantuml
@startuml
left to right direction
actor "Visitor" as v
actor "Registered User" as u
actor "Admin" as a
u <-- a
rectangle Application {
  usecase "Register" as R
  usecase "Connect" as C
  usecase "Create a Group" as CG
  usecase "Add user in one of my groups" as AU
  usecase "Delete user in one of my groups" as AU
  usecase "Delete a Group" as DG
  usecase "Change role" as CR
  usecase "Send message in one of my group" as SM
  usecase "Join a group" as JM
  usecase "View my groups messages" as VM
}
a --> DG
a --> CR
v --> R
u --> C
u --> AU
u --> CG
u --> JM
u --> SM
u --> VM
@enduml
```

### Maquettes

A modifier/compléter...

```plantuml
@startsalt
<style>
header {
  TextAlignement right
  BackGroundColor gray
  FontColor white
}
</style>
header {- Alice@aol.fr | [Se déconnecter] }
{
{^Mes groupes
**Ceux dont je suis membre**
* Ensimag
* Grenoble INP
* <b>Club gaming
----
**Ceux que j'administre**
* Club Gaming
* Running
"<i>nom du nouveau groupe" 
 [Créer]
}|
{^"Discussion sur le groupe <b>Club Gaming"
{SI
  [Salut , ca va? ] | Charlie
  [Super, et toi?] | Asimov
  [On se fait un truc] | Asimov
  [Une idée? ] | Charlie
  . | [Hello, oui]
  ----|----
}
{+ "Une partie de LOL après?" | [Envoyer ] }
}
}
@endsalt
```

### Captures d'écran

#### Version PC

| Vue login | Vue admin groupe |
|:---:|:---:|
| <img src="images/login_pc.png" width="100%" height="50%"> | <img src="images/groupManagement_pc.png" width="100%" height="50%"> 

| Vue chat | Vue admin utilisateurs |
|:---:|:---:|
| <img src="images/groupChat_pc.png" width="100%"> | <img src="images/usersManagement_pc.png" width="100%"> |

#### Version mobile

Du responsive a été mis en place pour que l'application soit par exemple utilisable sur mobile. Les éléments de navigation du header ont été déplacés dans le footer et un bouton de retour permettant de revenir aux groupes dans n'importe quelle autre vue a été ajouté.

| Vue login | Vue admin groupe |
|:---:|:---:|
| <img src="images/login_mobile.png" width="40%" height="20%"> | <img src="images/groupManagement_mobile.png" width="40%" height="20%"> 

| Vue groupes | Vue admin utilisateurs |
|:---:|:---:|
| <img src="images/groups_mobile.png" width="40%" height="20%">| <img src="images/usersManagement_mobile.png" width="40%" height="20%"> |

| Vue chat |
|:---:|
| <img src="images/groupChat_mobile.png" width="40%" height="20%"> |


### API mise en place

La documentation de l'API est disponible à l'adresse suivante : [https://groupomania.osc-fr1.scalingo.io/doc/](https://groupomania.osc-fr1.scalingo.io/doc/)  
Ou en local à l'adresse suivante : [http://localhost:3000/doc/](http://localhost:3000/doc)

## Architecture du code

### FrontEnd

Côté frontend nous avons essayé de découper au maximum notre code en composant afin qu'il soit plus clair et que certains bouts soient réutilisables si besoin. Nous avons 4 vues avec accueil, Login, MyGroups et Register et 10 composants. Pour la liste des groups nous avons par exemple dans MyGroups deux GroupList composées elles mêmes de plusieurs GroupItems, ainsi qu'un CreateGroup. De même pour la page de gestion des groupes qui a différents composants pour l'ajout et la suppression des membres.

![Composants](images/frontend_Diagram.png)

### Backend

#### Schéma de votre base de donnée


```plantuml
class User{
  name
  email
  passhash
  isAdmin : boolean
}

class Message{
  content
}

class Group{
  name
}

User "1" -- "n" Message : posts
Group "1" -- "n" Message : contains

User "n" -- "n"  Group : is member 
User "1" -- "n"  Group : create and own
```

#### Architecture de votre code

![Architecture](images/archi.drawio.png)

Notre application suit la structuration [3-tiers](https://fr.wikipedia.org/wiki/Architecture_trois_tiers).
Nous avons un frontend en React qui communique avec un backend en Node.js via des requêtes HTTP. Le frontend est structuré en composants React qui gèrent l'affichage et les interactions avec l'utilisateur.*

Le backend est structuré en 3 parties principales :

- `controllers` : contient les fonctions qui gèrent les requêtes HTTP
- `models` : contient les modèles de données
- `routes` : contient les routes de l'API

Il communique avec une base de données PostgreSQL via l'ORM Sequelize.
Cette base de données hébergée sur Scalingo contient 3 tables : `users`, `groups` et `messages`.

### Gestion des rôles et droits

Expliquer ici les différents rôles mis en place, et comment ils sont gérés dans votre code.

- Coté backend

Dans le backend, nous avons mis en place un middleware `verifyToken` qui vérifie que le token d'accès fourni dans la requête est valide.

Nous avons également mis en place un middleware `verifyAdmin` qui vérifie que l'utilisateur est un administrateur ainsi `verifyOwnershipOrMembership` qui vérifie que l'utilisateur est soit membre soit propriétaire du groupe.



- Coté frontend

Dans le frontend, nous avons mis en place un hook `useAuth` qui permet de stocker les informations de l'utilisateur connecté et de gérer la connexion/déconnexion.


## Test

### Backend

Nous avons mis en place des tests unitaires pour les fonctions du backend. Nous avons utilisé le framework Jest pour les tests unitaires couplé à Supertest.

Nous sommes parvenus à obtenir une couverture de 94.59% pour les fonctions du backend.

### Frontend

Nous avons utilisé Cypress pour les tests d'intégration du frontend. Nous avons écrit des tests pour les fonctionnalités de connexion, d'inscription et de création de groupe.

## Intégration + déploiement (/3)

Nous avons mis en place une intégration continue avec Gitlab CI/CD. A chaque push sur la branche `main`, la syntaxe est vérifiée par le lint et les tests sont lancés. Si ces 2 étapes passent, le backend et le frontend sont déployés sur Scalingo.
Nous avons également mis en place un vérification avec SonarQube pour vérifier la qualité du code et des badges pour afficher les résultats des tests sur la page du projet.

## Installation en local

### Prérequis

- Node.js
- npm
- SQLite

### Mise en place

1. Cloner le dépôt
2. Installer les dépendances du backend : `cd backend && npm install`
3. Installer les dépendances du frontend : `cd frontend && npm install`
4. Modifier le fichier `frontend/config.js` pour indiquer l'URL du backend (localhost:3000 par défaut)

### Lancement

1. Lancer le backend : `cd backend && npm run startdev`
2. Lancer le frontend : `cd frontend && npm run dev`

Se rendre sur `http://localhost:5173` pour accéder à l'application.

## Version en ligne

L'application est disponible en ligne à l'adresse suivante : [https://groupomania.osc-fr1.scalingo.io/frontend/](https://groupomania.osc-fr1.scalingo.io/frontend/)

