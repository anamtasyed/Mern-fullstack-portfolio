describe("Projects Page E2E Testing", () => {
    beforeEach(() => {
        cy.visit("/projects");
    });
    it("Should display the Home Page", () => {
        cy.contains("Projects").should("be.visible");
    });
    it("Should display my project information", () => {
        cy.get("body").should("be.visible");
    })
})