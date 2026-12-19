import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="rounded-xl border border-emerald-950/10 bg-white p-12 text-center shadow-sm">
      <h1 className="font-serif text-6xl font-bold text-emerald-900">404</h1>
      <p className="mt-3 text-lg text-slate-600">La página que buscas no existe.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
      >
        Volver al catálogo
      </Link>
    </section>
  );
}

export default NotFoundPage;
