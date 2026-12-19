import { fetchJson, ApiError } from './httpClient';

export { ApiError };

const GRAPHQL_ENDPOINT = `${import.meta.env.BASE_URL}graphql`;

export const LIBROS_POR_GENERO_QUERY = `
  query GetLibrosPorGenero($genero: String!, $limite: Int!) {
    librosPorGenero(genero: $genero, limite: $limite) {
      genero
      totalEnGenero
      libros {
        id
        titulo
        autor
        isbn
        genero
        anio
        copiasTotales
        copiasPrestadas
        copiasDisponibles
        prestamosActivos {
          id
          fechaPrestamo
          usuario {
            id
            nombre
          }
        }
      }
    }
  }
`;

export async function fetchLibrosPorGenero(genero, limite = 10, { signal } = {}) {
  const payload = await fetchJson(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: LIBROS_POR_GENERO_QUERY,
      variables: { genero, limite },
    }),
    signal,
  });

  if (payload.errors?.length) {
    const [primerError] = payload.errors;
    const esNegocio = primerError.extensions?.code === 'NOT_FOUND';
    throw new ApiError(
      primerError.message,
      esNegocio ? 404 : 'graphql'
    );
  }

  return payload.data.librosPorGenero;
}
