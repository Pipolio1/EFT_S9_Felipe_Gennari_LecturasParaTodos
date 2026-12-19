function StartupError({
  title = 'No se pudo iniciar la aplicación',
  message,
  onRetry,
}) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16">
      <div
        className="rounded-xl border border-red-300 bg-red-50 p-8 text-center shadow-sm"
        role="alert"
      >
        <h2 className="text-xl font-bold text-red-800">{title}</h2>
        <p className="mt-3 text-sm text-red-900">{message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-800"
        >
          Recargar página
        </button>
      </div>
    </main>
  );
}

export default StartupError;
