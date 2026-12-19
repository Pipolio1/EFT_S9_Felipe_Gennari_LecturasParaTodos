import { fetchLibros, fetchUsuarios } from '../../services/api';
import { fetchLibrosPorGenero } from '../../services/graphql';
import { libros } from '../data';

describe('handlers de MSW', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('GET /api/libros devuelve el catálogo completo con copias calculadas', async () => {
    const lista = await fetchLibros();
    expect(lista).toHaveLength(libros.length);
    expect(lista.every((l) => l.copiasTotales === l.copiasPrestadas + l.copiasDisponibles)).toBe(true);
  });

  test('GET /api/usuarios devuelve los préstamos ordenados (activos primero)', async () => {
    const usuarios = await fetchUsuarios();
    const matias = usuarios.find((u) => u.nombre === 'Matías Fuentes');
    expect(matias.prestamos[0].activo).toBe(true);
    expect(matias.prestamos.at(-1).activo).toBe(false);
  });

  test('GetLibrosPorGenero devuelve los libros con usuarios con préstamos activos', async () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);

    const res = await fetchLibrosPorGenero('Fantasía');
    expect(res.libros).toHaveLength(5);
    const comunidad = res.libros.find((l) => l.titulo.includes('comunidad'));
    expect(comunidad.prestamosActivos.map((p) => p.usuario.nombre)).toEqual([
      'Tomás Reyes',
      'Valentina Rojas',
    ]);
  });

  test('GetLibrosPorGenero responde con lista vacía para un género sin títulos', async () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);

    const res = await fetchLibrosPorGenero('Poesía');
    expect(res.totalEnGenero).toBe(0);
    expect(res.libros).toEqual([]);
  });

  test('GetLibrosPorGenero responde con error NOT_FOUND para un género desconocido', async () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);

    await expect(fetchLibrosPorGenero('Novela Gráfica')).rejects.toMatchObject({
      status: 404,
      message: 'No existe el género "Novela Gráfica"',
    });
  });

  test('GetLibrosPorGenero simula el fallo 500 aleatorio del servidor', async () => {
    jest.spyOn(Math, 'random').mockReturnValue(0);

    await expect(fetchLibrosPorGenero('Ficción')).rejects.toMatchObject({
      status: 500,
    });
  });
});
