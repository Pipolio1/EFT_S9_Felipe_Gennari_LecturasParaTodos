function LoadingSpinner({ message = 'Cargando...' }) {
  return (
    <div
      className="flex flex-col items-center gap-3 py-12 text-slate-600"
      role="status"
      aria-live="polite"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-900/20 border-t-emerald-800" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
