describe('Student Assignment Tracker E2E Tests', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('Displays the Home Dashboard', () => {
    cy.contains('Make every deadline').should('be.visible');
    cy.contains('Total Assignments').should('be.visible');
  });

  it('Opens the Assignments page', () => {
    cy.contains('button', 'Assignments').click();
    cy.contains('My Assignments').should('be.visible');
  });

  it('Displays the assignment search box', () => {
    cy.contains('button', 'Assignments').click();
    cy.get('input[aria-label="Search assignments"]')
      .should('be.visible');
  });

  it('Selects the Completed filter', () => {
    cy.contains('button', 'Assignments').click();
    cy.contains('button', 'Completed')
      .click()
      .should('have.class', 'selected');
  });

  it('Requires sign in before adding an assignment', () => {
    cy.contains('button', /add assignment/i).click();
    cy.contains('h1, h2, h3', 'Sign in')
      .should('be.visible');
  });

});