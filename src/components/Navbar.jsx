import { NavLink } from 'react-router';

const linkClasses = ({ isActive }) =>
  `rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-amber-400 text-emerald-950 shadow-sm'
      : 'text-emerald-50 hover:bg-emerald-800 hover:text-white'
  }`;

function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-emerald-950 shadow-md">
      <nav
        className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"
        aria-label="Navegación principal"
      >
        <NavLink to="/" className="flex items-center gap-2 text-xl font-bold text-white">
          <span aria-hidden="true" className="text-2xl">📚</span>
          <span>
            Lecturas <span className="text-amber-400">para Todos</span>
          </span>
        </NavLink>
        <ul className="flex flex-wrap gap-2">
          <li>
            <NavLink to="/" end className={linkClasses}>
              Catálogo de libros
            </NavLink>
          </li>
          <li>
            <NavLink to="/usuarios" className={linkClasses}>
              Usuarios y préstamos
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
