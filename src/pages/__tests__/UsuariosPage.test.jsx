import { screen, fireEvent } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../../../jest.setup';
import { renderWithProviders } from '../../test-utils';
import UsuariosPage from '../UsuariosPage';

describe('UsuariosPage', () => {
  test('muestra la carga y luego los usuarios con sus préstamos', async () => {
    renderWithProviders(<UsuariosPage />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios y préstamos...');

    expect(
      await screen.findByRole('heading', { name: 'Valentina Rojas' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Matías Fuentes' })).toBeInTheDocument();
    expect(screen.getAllByText('En préstamo').length).toBeGreaterThan(0);
    expect(screen.getByText(/Actualmente hay 10 préstamos activos/)).toBeInTheDocument();
  });

  test('ante un error muestra el mensaje y reintenta con éxito', async () => {
    server.use(http.get('*/api/usuarios', () => new HttpResponse(null, { status: 500 })));

    renderWithProviders(<UsuariosPage />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'El servidor tuvo un problema al responder.'
    );

    server.resetHandlers();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(
      await screen.findByRole('heading', { name: 'Valentina Rojas' })
    ).toBeInTheDocument();
  });
});
