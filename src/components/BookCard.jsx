import CopyBadge from './CopyBadge';
import BorrowersList from './BorrowersList';

function BookCard({ libro }) {
  return (
    <article className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-950/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="space-y-2">
        <span className="text-xs font-medium uppercase tracking-wide text-amber-700">
          {libro.anio}
        </span>
        <h2 className="font-serif text-xl font-bold leading-snug text-emerald-950">
          {libro.titulo}
        </h2>
        <p className="text-sm font-medium text-slate-700">{libro.autor}</p>
        <p className="text-xs text-slate-500">ISBN: {libro.isbn}</p>
      </div>

      <div className="space-y-3 border-t border-slate-100 pt-3">
        <CopyBadge disponibles={libro.copiasDisponibles} prestadas={libro.copiasPrestadas} />
        <BorrowersList prestamos={libro.prestamosActivos} />
      </div>
    </article>
  );
}

export default BookCard;
