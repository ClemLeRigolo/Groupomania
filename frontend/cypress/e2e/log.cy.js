// disable eslint rule for the line that is not used

/* global cy it describe */

describe('Création de compte et connexion', () => {
    it('devrait créer un compte et se connecter avec succès', () => {
      cy.visit('http://localhost:5173/'); // Accéder à votre application en utilisant l'URL correcte

      // Création de compte
      cy.get('#name').type('John Doe'); // Saisir le nom dans le champ
      cy.get('#registerEmail').type('johndoe@example.com'); // Saisir l'e-mail dans le champ
      cy.get('#registerPassword').type('Azerty1234!'); // Saisir le mot de passe dans le champ
      cy.get('#confirmPassword').type('Azerty1234!'); // Saisir à nouveau le mot de passe dans le champ de confirmation
      cy.get('button').contains('S\'inscrire').click(); // Cliquer sur le bouton d'inscription

      cy.get('#password').clear().type('Azerty1234!'); // Effacer le champ du mot de passe et saisir le mot de passe enregistré
      cy.get('button').contains('Login').click(); // Cliquer sur le bouton de connexion
  
      cy.contains('Bienvenue'); // Vérifier que le message de bienvenue s'affiche
    });
  });