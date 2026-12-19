import { http, HttpResponse, delay } from 'msw';
import { graphql } from 'msw/graphql';
import {
  GENEROS,
  libros,
  usuarios,
  resumenLibro,
  prestamosDeUsuario,
  prestamosActivosDeLibro,
} from './data.js';

const api = graphql.link('*/graphql');

export const handlers = [
  // REST: catálogo resumido de libros con conteo de copias.
  http.get('*/api/libros', async () => {
    await delay(600);
    return HttpResponse.json(libros.map(resumenLibro));
  }),

  // REST: usuarios con el detalle de sus préstamos (vigentes y devueltos).
  http.get('*/api/usuarios', async () => {
    await delay(700);
    return HttpResponse.json(
      usuarios.map((u) => ({
        id: u.id,
        nombre: u.nombre,
        prestamos: prestamosDeUsuario(u.id),
      }))
    );
  }),

  // GraphQL: libros de un género (máximo `limite`) con los usuarios que
  // mantienen copias prestadas, en una única consulta anidada.
  api.query('GetLibrosPorGenero', async ({ variables }) => {
    await delay(800);

    const { genero, limite = 10 } = variables;

    if (!GENEROS.includes(genero)) {
      return HttpResponse.json({
        data: { librosPorGenero: null },
        errors: [
          {
            message: `No existe el género "${genero}"`,
            extensions: { code: 'NOT_FOUND' },
          },
        ],
      });
    }

    const delGenero = libros.filter((l) => l.genero === genero);
    const visibles = delGenero.slice(0, limite);

    return HttpResponse.json({
      data: {
        librosPorGenero: {
          genero,
          totalEnGenero: delGenero.length,
          libros: visibles.map((l) => ({
            ...resumenLibro(l),
            prestamosActivos: prestamosActivosDeLibro(l.id),
          })),
        },
      },
    });
  }),
];
