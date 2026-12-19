describe('Lecturas para Todos - Usuarios y préstamos', () => {
  it('navega a Usuarios y préstamos y muestra libros, ISBN, fechas de préstamo y devolución', () => {
    cy.visit('/');
    cy.contains('nav a', 'Usuarios y préstamos').click();

    cy.location('pathname').should('include', '/usuarios');
    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible');
    cy.contains('Actualmente hay 10 préstamos activos.').should('be.visible');

    cy.contains('article', 'Valentina Rojas').within(() => {
      cy.contains('2 libros en préstamo').should('be.visible');
      cy.contains('td', 'Dune').should('be.visible');
      cy.contains('978-84-410-0756-6').should('be.visible');
      cy.contains('2026-11-20').should('be.visible');
      cy.contains('Fahrenheit 451').should('be.visible');
      cy.contains('2026-11-10').should('be.visible');
      cy.get('tbody').find('span').filter(':contains("En préstamo")').should('have.length', 2);
    });

    cy.contains('article', 'Diego Morales').within(() => {
      cy.contains('Sapiens: De animales a dioses').should('be.visible');
      cy.contains('2026-11-28').should('be.visible');
    });
  });
});
