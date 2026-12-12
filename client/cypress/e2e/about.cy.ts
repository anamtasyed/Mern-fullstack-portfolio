describe("About Page E2E Testing", () => {
    beforeEach(() => {
        cy.visit("/about");
    });
    it("Should display the About Page", () => {
        cy.contains("About").should("be.visible");
    });
    it("Should display my personal information", () => {
        cy.get("body").should("be.visible");
    })
})