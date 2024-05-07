/* global cy it describe */

describe("Modifier un utilisateur", () => {
    it("connexion à un compte et modification d'un utilisateur", () => {
        cy.visit("http://localhost:5173");
        cy.get("#email").type("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.get("#password").type("Azerty1234!");
        cy.get("button").contains("Login").click();

        cy.contains("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        //Click on the admin-btn class
        cy.get('.admin-btn').first().click();
        //Récupérer la balise tr dont un td contenu à l'intérieur contient "johndoe@example.com"
        cy.get('tr').contains('td', 'johndoe@example.com').parent()
        .find('td').eq(3)
        .find('button')
        .click();

        cy.get('.edit-user')
        .find('label')
        .find('input')
        .first()
        .clear()
        .type('John Daube');

        cy.get('.edit-user')
        .find('select')
        .first()
        .find('option')
        .eq(1)
        .then(option => cy.wrap(option).invoke('val'))
        .then(value => {
            cy.get('select').select(value);
        });

        cy.get('.edit-user')
        .find('.update-btn')
        .click();

        cy.get('tr').contains('td', 'johndoe@example.com').parent()
        .find('td').eq(4)
        .find('button')
        .click();
    });
});