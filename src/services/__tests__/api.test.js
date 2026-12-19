import { http, HttpResponse } from 'msw';
import { server } from '../../../jest.setup';
import { fetchLibros, fetchUsuarios, ApiError } from '../api';

describe('fetchLibros (API REST)', () => {
  test('devuelve el catálogo de libros con el conteo de copias', async () => {
    const libros = await fetchLibros();

    expect(libros.length).toBeGreaterThan(30);
    const dune = libros.find((l) => l.titulo === 'Dune');
    expect(dune).toMatchObject({
      genero: 'Ciencia Ficción',
      copiasTotales: 4,
      copiasPrestadas: 2,
      copiasDisponibles: 2,
    });
  });

  test('traduce un 404 a ApiError con mensaje de catálogo', async () => {
    server.use(
      http.get('*/api/libros', () => new HttpResponse(null, { status: 404 }))
    );

    await expect(fetchLibros()).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
      message: 'El recurso solicitado no existe en el catálogo.',
    });
  });

  test('traduce un 500 a ApiError con mensaje de problema del servidor', async () => {
    server.use(
      http.get('*/api/libros', () => new HttpResponse(null, { status: 500 }))
    );

    await expect(fetchLibros()).rejects.toMatchObject({
      name: 'ApiError',
      status: 500,
      message: 'El servidor tuvo un problema al responder. Inténtalo de nuevo en unos segundos.',
    });
  });

  test('otros estados HTTP conservan el código en el mensaje', async () => {
    server.use(
      http.get('*/api/libros', () => new HttpResponse(null, { status: 400 }))
    );

    await expect(fetchLibros()).rejects.toMatchObject({
      name: 'ApiError',
      status: 400,
      message: 'La solicitud falló con estado 400.',
    });
  });

  test('un cuerpo JSON inválido se reporta como datos inválidos', async () => {
    server.use(
      http.get('*/api/libros', () => HttpResponse.text('no-es-json'))
    );

    await expect(fetchLibros()).rejects.toMatchObject({
      name: 'ApiError',
      status: 200,
      message: 'El servidor respondió con datos inválidos. Inténtalo nuevamente.',
    });
  });

  test('un fallo de red se reporta con estado "network"', async () => {
    server.use(http.get('*/api/libros', () => HttpResponse.error()));

    const promesa = fetchLibros();
    await expect(promesa).rejects.toBeInstanceOf(ApiError);
    await expect(promesa).rejects.toMatchObject({ status: 'network' });
  });

  test('una señal abortada propaga AbortError sin envolverla', async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(fetchLibros({ signal: controller.signal })).rejects.toMatchObject({
      name: 'AbortError',
    });
  });

  test('una cancelación durante la lectura del cuerpo propaga AbortError', async () => {
    const abortError = new DOMException('Cancelada', 'AbortError');
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.reject(abortError),
    });

    await expect(fetchLibros()).rejects.toBe(abortError);
    fetchSpy.mockRestore();
  });
});

describe('fetchUsuarios (API REST)', () => {
  test('devuelve los usuarios con sus préstamos vigentes y devueltos', async () => {
    const usuarios = await fetchUsuarios();

    expect(usuarios).toHaveLength(8);
    const valentina = usuarios.find((u) => u.nombre === 'Valentina Rojas');
    expect(valentina.prestamos.length).toBeGreaterThan(1);
    expect(valentina.prestamos[0]).toHaveProperty('libro.titulo');
    expect(valentina.prestamos.some((p) => p.activo)).toBe(true);
    expect(valentina.prestamos.some((p) => p.fechaDevolucion !== null)).toBe(true);
  });

  test('un fallo de red se reporta con estado "network"', async () => {
    server.use(http.get('*/api/usuarios', () => HttpResponse.error()));

    await expect(fetchUsuarios()).rejects.toMatchObject({
      name: 'ApiError',
      status: 'network',
    });
  });
});
