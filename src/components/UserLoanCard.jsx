function UserLoanCard({ usuario }) {
  const activos = usuario.prestamos.filter((p) => p.activo).length;

  return (
    <article className="overflow-hidden rounded-xl border border-emerald-950/10 bg-white shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-emerald-50/60 px-5 py-3">
        <h2 className="text-lg font-bold text-emerald-950">{usuario.nombre}</h2>
        <span className="rounded-full bg-emerald-900 px-3 py-1 text-xs font-semibold text-white">
          {activos} {activos === 1 ? 'libro en préstamo' : 'libros en préstamo'}
        </span>
      </header>

      {usuario.prestamos.length === 0 ? (
        <p className="px-5 py-4 text-sm italic text-slate-500">
          Este usuario no registra préstamos.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th scope="col" className="px-5 py-2.5 font-semibold">Libro</th>
                <th scope="col" className="px-5 py-2.5 font-semibold">ISBN</th>
                <th scope="col" className="px-5 py-2.5 font-semibold">Fecha de préstamo</th>
                <th scope="col" className="px-5 py-2.5 font-semibold">Fecha de devolución</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usuario.prestamos.map((prestamo) => (
                <tr key={prestamo.id} className="align-top">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-emerald-950">{prestamo.libro.titulo}</p>
                    <p className="text-xs text-slate-600">{prestamo.libro.autor}</p>
                  </td>
                  <td className="px-5 py-3 text-xs text-slate-600">{prestamo.libro.isbn}</td>
                  <td className="px-5 py-3">
                    <time dateTime={prestamo.fechaPrestamo}>{prestamo.fechaPrestamo}</time>
                  </td>
                  <td className="px-5 py-3">
                    {prestamo.activo ? (
                      <span className="inline-block rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
                        En préstamo
                      </span>
                    ) : (
                      <time dateTime={prestamo.fechaDevolucion} className="text-slate-700">
                        {prestamo.fechaDevolucion}
                      </time>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default UserLoanCard;
