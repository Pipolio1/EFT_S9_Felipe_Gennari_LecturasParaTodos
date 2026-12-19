function CopyBadge({ disponibles, prestadas }) {
  const agotado = disponibles === 0;
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
      <span
        className={`rounded-full px-2.5 py-1 ${
          agotado
            ? 'bg-red-100 text-red-800'
            : 'bg-emerald-100 text-emerald-900'
        }`}
      >
        {agotado ? 'Sin copias disponibles' : `${disponibles} disponibles`}
      </span>
      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-amber-900">
        {prestadas} prestadas
      </span>
    </div>
  );
}

export default CopyBadge;
