import { screen, fireEvent } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { graphql } from 'msw/graphql';
import { server } from '../../../jest.setup';
import { renderWithProviders } from '../../test-utils';
import CatalogoPage from '../CatalogoPage';

const api = graphql.link('*/graphql');

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.5);
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('CatalogoPage', () => {
  test('carga Ciencia Ficción por defecto mostrando un máximo de 10 libros de 14', async () => {
    renderWithProviders(<CatalogoPage />);

    expect(screen.getByRole('heading', { name: 'Catálogo de libros' })).toBeInTheDocument();

    expect(await screen.findByText(/Mostrando 10 de 14 libros en/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Dune' })).toBeInTheDocument();
    expect(screen.getAllByText('Valentina Rojas').length).toBeGreaterThan(0);
    expect(screen.queryByRole('heading', { name: 'Ready Player One' })).not.toBeInTheDocument();
  });

  test('filtra por otro género y muestra todos sus libros cuando son menos de 10', async () => {
    renderWithProviders(<CatalogoPage />);
    await screen.findByText(/Mostrando 10 de 14/);

    fireEvent.click(screen.getByRole('button', { name: 'Fantasía (5)' }));

    expect(await screen.findByText(/Mostrando 5 de 5 libros en/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /comunidad del anillo/ })).toBeInTheDocument();
  });

  test('muestra el estado vacío para un género sin libros', async () => {
    renderWithProviders(<CatalogoPage />);
    await screen.findByText(/Mostrando 10 de 14/);

    fireEvent.click(screen.getByRole('button', { name: 'Poesía (0)' }));

    expect(
      await screen.findByText('No hay libros registrados en Poesía por ahora.')
    ).toBeInTheDocument();
  });

  test('ante un error 500 de GraphQL muestra la alerta y reintenta con éxito', async () => {
    let fallar = true;
    server.use(
      api.query('GetLibrosPorGenero', () => {
        if (fallar) {
          return HttpResponse.json({ errors: [{ message: 'Error interno del servidor' }] }, { status: 500 });
        }
        return HttpResponse.json({
          data: {
            librosPorGenero: { genero: 'Ciencia Ficción', totalEnGenero: 0, libros: [] },
          },
        });
      })
    );

    renderWithProviders(<CatalogoPage />);

    const alerta = await screen.findByRole('alert');
    expect(alerta).toHaveTextContent('El servidor tuvo un problema al responder.');

    fallar = false;
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(
      await screen.findByText('No hay libros registrados en Ciencia Ficción por ahora.')
    ).toBeInTheDocument();
  });

  test('ante un 404 de género desconocido oculta el botón de reintento', async () => {
    server.use(
      api.query('GetLibrosPorGenero', () =>
        HttpResponse.json({
          data: { librosPorGenero: null },
          errors: [{ message: 'No existe el género', extensions: { code: 'NOT_FOUND' } }],
        })
      )
    );

    renderWithProviders(<CatalogoPage />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No existe el género');
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
  });

  test('muestra error del catálogo REST y reintenta al hacer clic', async () => {
    let fallar = true;
    server.use(
      http.get('*/api/libros', () =>
        fallar ? new HttpResponse(null, { status: 500 }) : HttpResponse.json([])
      )
    );

    renderWithProviders(<CatalogoPage />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'El servidor tuvo un problema al responder.'
    );

    fallar = false;
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findByRole('button', { name: 'Ciencia Ficción (0)' })).toBeInTheDocument();
    expect(await screen.findByText(/Mostrando 10 de 14 libros en/)).toBeInTheDocument();
  });
});
