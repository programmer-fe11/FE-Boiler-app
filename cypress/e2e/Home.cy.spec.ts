describe('/home', () => {
  beforeEach(() => {
    cy.visit('/brand');
    cy.intercept('GET', '**/v2/brands*', { fixture: 'brand' });
    cy.intercept('GET', '**/v2/category/tree', {
      fixture: 'brand-category',
    });
    cy.intercept('GET', '**/v2/brands/**/list-category', {
      fixture: 'brand-detail',
    });
  });

  it('should have correct breadcrumb', () => {
    cy.getByName('breadcrumb').within(() => {
      cy.contains('Settings');
      cy.contains('Asset');
      cy.contains('Brand');
    });
  });
});
