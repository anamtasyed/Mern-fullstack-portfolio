describe("Services Page E2E Testing", () => {
    beforeEach(() => {
        cy.visit("/services");
    });
    it("Should display the Home Page", () => {
        cy.contains("Home").should("be.visible");
    });
    it("Should display my project information", () => {
        cy.get("body").should("be.visible");
    })
})