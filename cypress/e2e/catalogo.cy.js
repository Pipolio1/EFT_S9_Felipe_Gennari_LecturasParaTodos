describe('Lecturas para Todos - Catálogo por género', () => {
  it('carga Ciencia Ficción mostrando un máximo de 10 libros, sus copias y quién los tiene prestados', () => {
    cy.visit('/');

    cy.contains('h1', 'Catálogo de libros').should('be.visible');
    cy.contains('button', 'Ciencia Ficción (14)').should('have.attr', 'aria-pressed', 'true');
    cy.contains(/Mostrando 10 de 14 libros en/).should('be.visible');

    cy.get('main .grid article').should('have.length', 10);

    cy.contains('article', 'Dune').within(() => {
      cy.contains('Frank Herbert').should('be.visible');
      cy.contains('ISBN: 978-84-410-0756-6').should('be.visible');
      cy.contains('2 disponibles').should('be.visible');
      cy.contains('2 prestadas').should('be.visible');
      cy.contains('Valentina Rojas').should('be.visible');
      cy.contains('Matías Fuentes').should('be.visible');
    });

    cy.contains('article', 'George Orwell').within(() => {
      cy.get('h2').should('have.text', '1984');
      cy.contains('Diego Morales').should('be.visible');
      cy.contains('Sofía Herrera').should('be.visible');
    });

    cy.contains('article', 'Isaac Asimov').within(() => {
      cy.contains('Nadie tiene copias prestadas').should('be.visible');
    });
  });

  it('filtra por Fantasía y muestra los 5 libros del género', () => {
    cy.visit('/');
    cy.contains('button', 'Fantasía (5)').click();

    cy.contains(/Mostrando 5 de 5 libros en/).should('be.visible');
    cy.get('main .grid article').should('have.length', 5);
    cy.contains('article', 'El señor de los anillos: La comunidad del anillo').within(() => {
      cy.contains('Tomás Reyes').should('be.visible');
      cy.contains('Valentina Rojas').should('be.visible');
    });
  });

  it('muestra el estado vacío al seleccionar Poesía, que no tiene libros', () => {
    cy.visit('/');
    cy.contains('button', 'Poesía (0)').click();

    cy.contains('No hay libros registrados en Poesía por ahora.').should('be.visible');
    cy.get('main .grid article').should('not.exist');
  });
});
