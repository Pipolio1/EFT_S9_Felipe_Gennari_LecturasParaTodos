function GenreFilter({ generos, seleccionado, onSelect }) {
  return (
    <div
      role="group"
      aria-label="Filtrar por género literario"
      className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap"
    >
      {generos.map(({ genero, total }) => {
        const activo = genero === seleccionado;
        return (
          <button
            key={genero}
            type="button"
            aria-pressed={activo}
            onClick={() => onSelect(genero)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              activo
                ? 'border-emerald-900 bg-emerald-900 text-white shadow-sm'
                : 'border-emerald-900/20 bg-white text-emerald-950 hover:border-emerald-700 hover:bg-emerald-50'
            }`}
          >
            {genero} <span className="ml-1 opacity-80">({total})</span>
          </button>
        );
      })}
    </div>
  );
}

export default GenreFilter;
