describe("Home Page E2E Testing", () => {
    beforeEach(() => {
        cy.visit("/");
    });
    it("Should display the Home Page", () => {
        cy.contains("Home").should("be.visible");
    });
    it("Should display my portfolio introductions", () => {
        cy.get("body").should("be.visible");
    })
})