describe('/home', () => {
  beforeEach(() => {
    cy.visit('/brand');
    cy.intercept('GET', '**//v2/brands*', { fixture: 'brand' });
  });

  it('should have correct breadcrumb', () => {
    cy.getByName('breadcrumb').within(() => {
      cy.contains('Settings');
      cy.contains('Asset');
      cy.contains('Brand');
    });
  });
});
