import { HttpResponse } from 'msw';
import { graphql } from 'msw/graphql';
import { server } from '../../../jest.setup';
import { fetchLibrosPorGenero } from '../graphql';

const api = graphql.link('*/graphql');

describe('fetchLibrosPorGenero (API GraphQL)', () => {
  test('devuelve hasta 10 libros con sus préstamos activos anidados', async () => {
    const resultado = await fetchLibrosPorGenero('Ciencia Ficción', 10);

    expect(resultado.genero).toBe('Ciencia Ficción');
    expect(resultado.totalEnGenero).toBe(14);
    expect(resultado.libros).toHaveLength(10);

    const dune = resultado.libros.find((l) => l.titulo === 'Dune');
    expect(dune.prestamosActivos).toHaveLength(2);
    expect(dune.prestamosActivos[0]).toMatchObject({
      usuario: { nombre: 'Valentina Rojas' },
    });
  });

  test('respeta un límite personalizado menor', async () => {
    const resultado = await fetchLibrosPorGenero('Ficción', 3);
    expect(resultado.libros).toHaveLength(3);
    expect(resultado.totalEnGenero).toBe(6);
  });

  test('un género inexistente se traduce a ApiError 404 desde extensions.code', async () => {
    server.use(
      api.query('GetLibrosPorGenero', () =>
        HttpResponse.json({
          data: { librosPorGenero: null },
          errors: [
            {
              message: 'No existe el género "Comics"',
              extensions: { code: 'NOT_FOUND' },
            },
          ],
        })
      )
    );

    await expect(fetchLibrosPorGenero('Comics')).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
      message: 'No existe el género "Comics"',
    });
  });

  test('un fallo interno del resolver es recuperable', async () => {
    server.use(
      api.query('GetLibrosPorGenero', () =>
        HttpResponse.json({
          data: { librosPorGenero: null },
          errors: [
            {
              message: 'Fallo parcial del resolver',
              extensions: { code: 'INTERNAL_SERVER_ERROR' },
            },
          ],
        })
      )
    );

    await expect(fetchLibrosPorGenero('Ficción')).rejects.toMatchObject({
      name: 'ApiError',
      status: 'graphql',
      message: 'Fallo parcial del resolver',
    });
  });

  test('un error HTTP 500 se reporta como problema del servidor', async () => {
    server.use(
      api.query('GetLibrosPorGenero', () =>
        HttpResponse.json(
          { errors: [{ message: 'Error interno del servidor' }] },
          { status: 500 }
        )
      )
    );

    await expect(fetchLibrosPorGenero('Ficción')).rejects.toMatchObject({
      name: 'ApiError',
      status: 500,
    });
  });

  test('un cuerpo JSON inválido se reporta como datos inválidos', async () => {
    server.use(
      api.query('GetLibrosPorGenero', () => HttpResponse.text('no-es-json'))
    );

    await expect(fetchLibrosPorGenero('Ficción')).rejects.toMatchObject({
      name: 'ApiError',
      status: 200,
      message: 'El servidor respondió con datos inválidos. Inténtalo nuevamente.',
    });
  });

  test('un fallo de red se reporta con estado "network"', async () => {
    server.use(api.query('GetLibrosPorGenero', () => HttpResponse.error()));

    await expect(fetchLibrosPorGenero('Ficción')).rejects.toMatchObject({
      name: 'ApiError',
      status: 'network',
    });
  });

  test('una señal abortada propaga AbortError sin envolverla', async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      fetchLibrosPorGenero('Ficción', 10, { signal: controller.signal })
    ).rejects.toMatchObject({ name: 'AbortError' });
  });

  test('una cancelación durante la lectura del cuerpo propaga AbortError', async () => {
    const abortError = new DOMException('Cancelada', 'AbortError');
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.reject(abortError),
    });

    await expect(fetchLibrosPorGenero('Ficción')).rejects.toBe(abortError);
    fetchSpy.mockRestore();
  });
});
