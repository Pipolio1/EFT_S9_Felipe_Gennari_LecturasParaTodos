import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchLibros, selectCatalogo, selectGenerosResumen } from '../features/catalogo/catalogoSlice';
import {
  fetchLibrosPorGenero,
  selectGenero,
  setGeneroSeleccionado,
} from '../features/genero/generoSlice';
import { LIMITE_POR_GENERO } from '../constants/generos';
import GenreFilter from '../components/GenreFilter';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function CatalogoPage() {
  const dispatch = useAppDispatch();
  const catalogo = useAppSelector(selectCatalogo);
  const generosResumen = useAppSelector(selectGenerosResumen);
  const { generoSeleccionado, resultado, loading, error } = useAppSelector(selectGenero);

  useEffect(() => {
    const promise = dispatch(fetchLibros());
    return () => promise.abort();
  }, [dispatch]);

  useEffect(() => {
    const promise = dispatch(fetchLibrosPorGenero(generoSeleccionado));
    return () => promise.abort();
  }, [dispatch, generoSeleccionado]);

  const reintentar = () => {
    dispatch(fetchLibros());
    dispatch(fetchLibrosPorGenero(generoSeleccionado));
  };

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-bold text-emerald-950 sm:text-4xl">
          Catálogo de libros
        </h1>
        <p className="max-w-2xl text-slate-600">
          Explora nuestra colección por género literario. Consulta la disponibilidad de copias
          y quiénes tienen libros en préstamo (máximo {LIMITE_POR_GENERO} libros por género).
        </p>
      </div>

      {catalogo.error ? (
        <ErrorMessage error={catalogo.error} onRetry={reintentar} />
      ) : (
        <GenreFilter
          generos={generosResumen}
          seleccionado={generoSeleccionado}
          onSelect={(genero) => dispatch(setGeneroSeleccionado(genero))}
        />
      )}

      {loading && <LoadingSpinner message={`Buscando libros de ${generoSeleccionado}...`} />}

      {!loading && error && <ErrorMessage error={error} onRetry={reintentar} />}

      {!loading && !error && resultado && (
        resultado.totalEnGenero === 0 ? (
          <div className="rounded-xl border border-dashed border-emerald-900/25 bg-white p-8 text-center text-slate-600">
            <p className="text-lg font-semibold text-emerald-950">
              No hay libros registrados en {resultado.genero} por ahora.
            </p>
            <p className="mt-1 text-sm">Prueba seleccionando otro género literario.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm font-medium text-slate-600" role="status">
              Mostrando {resultado.libros.length} de {resultado.totalEnGenero} libros en{' '}
              <strong className="text-emerald-950">{resultado.genero}</strong>
              {resultado.totalEnGenero > LIMITE_POR_GENERO &&
                ` (límite máximo de ${LIMITE_POR_GENERO} por género)`}
            </p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {resultado.libros.map((libro) => (
                <BookCard key={libro.id} libro={libro} />
              ))}
            </div>
          </div>
        )
      )}
    </section>
  );
}

export default CatalogoPage;
