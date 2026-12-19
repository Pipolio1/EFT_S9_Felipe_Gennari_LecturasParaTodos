import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Navbar from '../Navbar';

describe('Navbar', () => {
  test('muestra la marca y marca como activo el enlace de la ruta actual', () => {
    render(
      <MemoryRouter initialEntries={['/usuarios']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /Lecturas para Todos/ })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Catálogo de libros' })).not.toHaveClass('bg-amber-400');
    expect(screen.getByRole('link', { name: 'Usuarios y préstamos' })).toHaveClass('bg-amber-400');
  });
});
