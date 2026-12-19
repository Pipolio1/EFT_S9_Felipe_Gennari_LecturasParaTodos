function BorrowersList({ prestamos }) {
  if (prestamos.length === 0) {
    return (
      <p className="text-xs italic text-slate-500">
        Nadie tiene copias prestadas de este libro.
      </p>
    );
  }

  return (
    <div className="text-xs text-slate-700">
      <p className="mb-1 font-semibold text-emerald-950">Usuarios con copias en préstamo:</p>
      <ul className="space-y-0.5">
        {prestamos.map((p) => (
          <li key={p.id} className="flex justify-between gap-2">
            <span>{p.usuario.nombre}</span>
            <time dateTime={p.fechaPrestamo} className="shrink-0 text-slate-500">
              {p.fechaPrestamo}
            </time>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BorrowersList;
