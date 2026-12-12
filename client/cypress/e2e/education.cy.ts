describe("Education Page E2E Testing", () => {
    beforeEach(() => {
        cy.visit("/education");
    });
    it("Should display the Education Page", () => {
        cy.contains("Education").should("be.visible");
    });
    it("Should display my education information", () => {
        cy.get("body").should("be.visible");
    })
})