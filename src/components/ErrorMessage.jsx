import { Link } from 'react-router';

function ErrorMessage({ error, onRetry }) {
  const canRetry = Boolean(onRetry) && error?.status !== 404;

  return (
    <div
      className="rounded-xl border border-red-300 bg-red-50 p-6 text-center shadow-sm"
      role="alert"
    >
      <h2 className="text-lg font-bold text-red-800">Algo salió mal</h2>
      <p className="mt-2 text-sm text-red-900">{error?.message}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {canRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800"
          >
            Reintentar
          </button>
        )}
        <Link
          to="/"
          className="rounded-lg border border-red-700 px-4 py-2 text-sm font-semibold text-red-800 transition-colors hover:bg-red-100"
        >
          Volver al catálogo
        </Link>
      </div>
    </div>
  );
}

export default ErrorMessage;
