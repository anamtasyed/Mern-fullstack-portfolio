describe("Contact Page E2E Testing", () => {
    beforeEach(() => {
        cy.visit("/contact");
    });
    it("debug: check staus code", () => {
        cy.request({ url: "/contact", failOnStatusCode: false}).then((res) => {
            cy.log("status: " + res.status);
            console.log(res.status, String(res.body).slice(0, 80));
        });
    });
    
    it("Should display the Contact Me page", () => {
        cy.contains("h1", "Contact Me").should("be.visible");
    });
    it("Should display all contact from fields", () => {
        cy.get('input[name="name"]').should("be.visible");
        cy.get('input[name="email"]').should("be.visible");
        cy.get('textarea[name="message"]').should("be.visible");  
    });
    it("Should allow users to submit a message", () => {
        cy.intercept("POST", "**/api/contacts", {
            statusCode: 201,
            body: {
                message: "Contact saved successfully!"
            }
        }).as("submitContact");

        cy.get('input[name="name"]').type("Anamta");
        cy.get('input[name="email"]').type("anamta@gmail.com");
        cy.get('textarea[name="message"]').type("Hello, I am interestedin your portfolio");
        
        cy.contains("Send message").click();

        cy.wait("@submitContact");

        cy.contains("Your message has been sent.").should("be.visible");
        
    });
});