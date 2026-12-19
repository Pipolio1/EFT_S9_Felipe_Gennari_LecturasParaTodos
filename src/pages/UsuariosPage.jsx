import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchUsuarios, selectUsuarios } from '../features/usuarios/usuariosSlice';
import UserLoanCard from '../components/UserLoanCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function UsuariosPage() {
  const dispatch = useAppDispatch();
  const { usuarios, loading, error } = useAppSelector(selectUsuarios);

  useEffect(() => {
    const promise = dispatch(fetchUsuarios());
    return () => promise.abort();
  }, [dispatch]);

  const totalActivos = (usuarios ?? []).reduce(
    (acc, u) => acc + u.prestamos.filter((p) => p.activo).length,
    0
  );

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-bold text-emerald-950 sm:text-4xl">
          Usuarios y libros prestados
        </h1>
        <p className="max-w-2xl text-slate-600">
          Consulta los préstamos vigentes y el historial de devoluciones de los usuarios de la biblioteca.
          {usuarios && ` Actualmente hay ${totalActivos} préstamos activos.`}
        </p>
      </div>

      {loading && <LoadingSpinner message="Cargando usuarios y préstamos..." />}
      {!loading && error && (
        <ErrorMessage error={error} onRetry={() => dispatch(fetchUsuarios())} />
      )}

      {!loading && !error && usuarios && (
        <div className="space-y-5">
          {usuarios.map((usuario) => (
            <UserLoanCard key={usuario.id} usuario={usuario} />
          ))}
        </div>
      )}
    </section>
  );
}

export default UsuariosPage;
