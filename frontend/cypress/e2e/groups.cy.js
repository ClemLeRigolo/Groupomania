/* global cy it describe */

describe("créer un groupe et ajouter puis supprimer un membre", () => {
    it("connexion à un compte et création de groupe", () => {
        cy.visit("http://localhost:5173");
        cy.get("#email").type("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.get("#password").type("Azerty1234!");
        cy.get("button").contains("Login").click();

        cy.contains("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.get("#groupName").type("Groupe de test");
        cy.get("button").contains("Créer").click();

        cy.contains("Groupe de test");
    }
    );

    it("ajout d'un membre au groupe", () => {
        cy.visit("http://localhost:5173");
        cy.get("#email").type("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.get("#password").type("Azerty1234!");
        cy.get("button").contains("Login").click();

        cy.contains("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.contains("Groupe de test").click();

        //on séléctionne l'utilisateur Sebastien.Viardot@grenoble-inp.org dans la comboBox
        cy.get("#memberAdd").select("Sebastien.Viardot@grenoble-inp.fr");
        cy.get("button").contains("Ajouter").click();

        cy.contains("Sebastien.Viardot@grenoble-inp.fr");
    }
    );

    it("suppression d'un membre du groupe", () => {
        cy.visit("http://localhost:5173");
        cy.get("#email").type("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.get("#password").type("Azerty1234!");
        cy.get("button").contains("Login").click();

        cy.contains("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.contains("Groupe de test").click();

        //on récupère le bouton placé dans la même ligne que l'utilisateur Sebastien.Viardot
        cy.contains("Sebastien.Viardot@grenoble-inp.fr").parent().find("button").click();

        //on vérifie que l'utilisateur n'est plus dans memberList mais il est toujours dans la comboBox
        cy.get("#memberList").should("not.contain", "Sebastien.Viardot@grenoble-inp.fr");
    }
    );

    it("suppression du groupe", () => {
        cy.visit("http://localhost:5173");
        cy.get("#email").type("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.get("#password").type("Azerty1234!");
        cy.get("button").contains("Login").click();

        cy.contains("hippolyte.bergeon-jouvencon@grenoble-inp.org");
        cy.contains("Groupe de test").click();

        cy.get("button").contains("Supprimer le groupe").click();

        cy.contains("Groupe de test").should("not.exist");
    }
    );
});