/* global cy it describe */

describe("envoyer un message", () => {
    it("connexion à un compte et envoi d'un message", () => {
        cy.visit("http://localhost:5173");
        cy.get("#email").type("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.get("#password").type("Azerty1234!");
        cy.get("button").contains("Login").click();

        cy.contains("hippolyte.bergeon-jouvencon@grenoble-inp.org");

        cy.contains("Ensiblagues").click();

        cy.get("#message").type("Ceci est un message de test");
        //Appuyer sur la touche "Entrée" pour envoyer le message
        cy.get("#message").type("{enter}");

        cy.contains("Ceci est un message de test");
    }
    );
}
);