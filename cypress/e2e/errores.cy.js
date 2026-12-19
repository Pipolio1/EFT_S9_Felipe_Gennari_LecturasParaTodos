describe('Lecturas para Todos - Manejo de errores y navegación directa', () => {
  it('muestra la página 404 para una ruta desconocida y permite volver al catálogo', () => {
    cy.visit('/ruta-que-no-existe');

    cy.contains('h1', '404').should('be.visible');
    cy.contains('La página que buscas no existe.').should('be.visible');

    cy.contains('a', 'Volver al catálogo').click();
    cy.contains('h1', 'Catálogo de libros').should('be.visible');
  });

  it('permite entrar directamente por URL a /usuarios y volver al catálogo', () => {
    cy.visit('/usuarios');

    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible');
    cy.contains('article', 'Camila Soto').within(() => {
      cy.contains('Neuromante').should('be.visible');
      cy.contains('El código Da Vinci').should('be.visible');
    });

    cy.contains('nav a', 'Catálogo de libros').click();
    cy.location('pathname').should('eq', '/EFT_S9_Felipe_Gennari_LecturasParaTodos/');
    cy.contains(/Mostrando 10 de 14 libros en/).should('be.visible');
  });
});
