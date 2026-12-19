import { GENEROS } from '../constants/generos.js';

export { GENEROS };

export const libros = [
  // Ciencia Ficción (14 títulos: permite verificar el límite de 10 por género)
  { id: 'lib-01', titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-84-410-0756-6', genero: 'Ciencia Ficción', anio: 1965, copiasTotales: 4 },
  { id: 'lib-02', titulo: 'Neuromante', autor: 'William Gibson', isbn: '978-84-450-0756-5', genero: 'Ciencia Ficción', anio: 1984, copiasTotales: 3 },
  { id: 'lib-03', titulo: 'Fundación', autor: 'Isaac Asimov', isbn: '978-84-663-1234-5', genero: 'Ciencia Ficción', anio: 1951, copiasTotales: 3 },
  { id: 'lib-04', titulo: 'Un mundo feliz', autor: 'Aldous Huxley', isbn: '978-84-204-1234-9', genero: 'Ciencia Ficción', anio: 1932, copiasTotales: 2 },
  { id: 'lib-05', titulo: '1984', autor: 'George Orwell', isbn: '978-84-670-4567-2', genero: 'Ciencia Ficción', anio: 1949, copiasTotales: 5 },
  { id: 'lib-06', titulo: 'El marciano', autor: 'Andy Weir', isbn: '978-84-680-7890-1', genero: 'Ciencia Ficción', anio: 2011, copiasTotales: 3 },
  { id: 'lib-07', titulo: 'Snow Crash', autor: 'Neal Stephenson', isbn: '978-84-370-2345-8', genero: 'Ciencia Ficción', anio: 1992, copiasTotales: 2 },
  { id: 'lib-08', titulo: 'La guía del viajero intergaláctico', autor: 'Douglas Adams', isbn: '978-84-264-5678-0', genero: 'Ciencia Ficción', anio: 1979, copiasTotales: 2 },
  { id: 'lib-09', titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', isbn: '978-84-480-8901-3', genero: 'Ciencia Ficción', anio: 1953, copiasTotales: 3 },
  { id: 'lib-10', titulo: 'Yo, robot', autor: 'Isaac Asimov', isbn: '978-84-397-0123-4', genero: 'Ciencia Ficción', anio: 1950, copiasTotales: 2 },
  { id: 'lib-11', titulo: 'El fin de la eternidad', autor: 'Isaac Asimov', isbn: '978-84-797-3456-7', genero: 'Ciencia Ficción', anio: 1955, copiasTotales: 2 },
  { id: 'lib-12', titulo: 'Solaris', autor: 'Stanislaw Lem', isbn: '978-84-120-6789-0', genero: 'Ciencia Ficción', anio: 1961, copiasTotales: 2 },
  { id: 'lib-13', titulo: 'Ubik', autor: 'Philip K. Dick', isbn: '978-84-900-1234-6', genero: 'Ciencia Ficción', anio: 1969, copiasTotales: 1 },
  { id: 'lib-14', titulo: 'Ready Player One', autor: 'Ernest Cline', isbn: '978-84-666-4567-9', genero: 'Ciencia Ficción', anio: 2011, copiasTotales: 2 },

  // Ficción (6 títulos)
  { id: 'lib-15', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-84-397-4567-8', genero: 'Ficción', anio: 1967, copiasTotales: 5 },
  { id: 'lib-16', titulo: 'El amor en los tiempos del cólera', autor: 'Gabriel García Márquez', isbn: '978-84-397-7890-1', genero: 'Ficción', anio: 1985, copiasTotales: 3 },
  { id: 'lib-17', titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', isbn: '978-84-370-0123-5', genero: 'Ficción', anio: 1605, copiasTotales: 4 },
  { id: 'lib-18', titulo: 'La casa de los espíritus', autor: 'Isabel Allende', isbn: '978-84-639-2345-6', genero: 'Ficción', anio: 1982, copiasTotales: 3 },
  { id: 'lib-19', titulo: 'Pedro Páramo', autor: 'Juan Rulfo', isbn: '978-84-206-5678-9', genero: 'Ficción', anio: 1955, copiasTotales: 2 },
  { id: 'lib-20', titulo: 'Rayuela', autor: 'Julio Cortázar', isbn: '978-84-670-8901-2', genero: 'Ficción', anio: 1963, copiasTotales: 2 },

  // Fantasía (5 títulos)
  { id: 'lib-21', titulo: 'El señor de los anillos: La comunidad del anillo', autor: 'J. R. R. Tolkien', isbn: '978-84-450-1234-0', genero: 'Fantasía', anio: 1954, copiasTotales: 4 },
  { id: 'lib-22', titulo: 'El nombre del viento', autor: 'Patrick Rothfuss', isbn: '978-84-410-4567-2', genero: 'Fantasía', anio: 2007, copiasTotales: 3 },
  { id: 'lib-23', titulo: 'Harry Potter y la piedra filosofal', autor: 'J. K. Rowling', isbn: '978-84-683-7890-5', genero: 'Fantasía', anio: 1997, copiasTotales: 5 },
  { id: 'lib-24', titulo: 'Juego de tronos', autor: 'George R. R. Martin', isbn: '978-84-450-8901-8', genero: 'Fantasía', anio: 1996, copiasTotales: 3 },
  { id: 'lib-25', titulo: 'El camino de los reyes', autor: 'Brandon Sanderson', isbn: '978-84-110-0123-1', genero: 'Fantasía', anio: 2010, copiasTotales: 2 },

  // Misterio (4 títulos)
  { id: 'lib-26', titulo: 'El código Da Vinci', autor: 'Dan Brown', isbn: '978-84-01-3456-4', genero: 'Misterio', anio: 2003, copiasTotales: 4 },
  { id: 'lib-27', titulo: 'La chica del tren', autor: 'Paula Hawkins', isbn: '978-84-397-6789-7', genero: 'Misterio', anio: 2015, copiasTotales: 2 },
  { id: 'lib-28', titulo: 'Asesinato en el Orient Express', autor: 'Agatha Christie', isbn: '978-84-450-9012-0', genero: 'Misterio', anio: 1934, copiasTotales: 3 },
  { id: 'lib-29', titulo: 'Gone Girl', autor: 'Gillian Flynn', isbn: '978-84-334-2345-3', genero: 'Misterio', anio: 2012, copiasTotales: 2 },

  // Historia (3 títulos)
  { id: 'lib-30', titulo: 'Sapiens: De animales a dioses', autor: 'Yuval Noah Harari', isbn: '978-84-9992-3456-7', genero: 'Historia', anio: 2011, copiasTotales: 4 },
  { id: 'lib-31', titulo: 'Historia de Chile', autor: 'Sergio Villalobos', isbn: '978-84-204-5678-0', genero: 'Historia', anio: 1995, copiasTotales: 2 },
  { id: 'lib-32', titulo: 'Guns, Germs and Steel', autor: 'Jared Diamond', isbn: '978-0-393-06131-4', genero: 'Historia', anio: 1997, copiasTotales: 2 },

  // Biografía (3 títulos)
  { id: 'lib-33', titulo: 'Steve Jobs', autor: 'Walter Isaacson', isbn: '978-84-9992-6789-0', genero: 'Biografía', anio: 2011, copiasTotales: 3 },
  { id: 'lib-34', titulo: 'Einstein: Su vida y su universo', autor: 'Walter Isaacson', isbn: '978-84-204-8901-3', genero: 'Biografía', anio: 2007, copiasTotales: 2 },
  { id: 'lib-35', titulo: 'El diario de Ana Frank', autor: 'Ana Frank', isbn: '978-84-670-1234-6', genero: 'Biografía', anio: 1947, copiasTotales: 4 },

  // Poesía (0 títulos: permite probar el estado vacío del catálogo)
];

export const usuarios = [
  { id: 'usr-01', nombre: 'Valentina Rojas' },
  { id: 'usr-02', nombre: 'Matías Fuentes' },
  { id: 'usr-03', nombre: 'Camila Soto' },
  { id: 'usr-04', nombre: 'Diego Morales' },
  { id: 'usr-05', nombre: 'Sofía Herrera' },
  { id: 'usr-06', nombre: 'Benjamín Castro' },
  { id: 'usr-07', nombre: 'Isidora Vega' },
  { id: 'usr-08', nombre: 'Tomás Reyes' },
];

// fechaDevolucion === null significa que el préstamo sigue vigente.
export const prestamos = [
  { id: 'pre-01', usuarioId: 'usr-01', libroId: 'lib-01', fechaPrestamo: '2026-11-20', fechaDevolucion: null },
  { id: 'pre-02', usuarioId: 'usr-02', libroId: 'lib-01', fechaPrestamo: '2026-11-25', fechaDevolucion: null },
  { id: 'pre-03', usuarioId: 'usr-03', libroId: 'lib-02', fechaPrestamo: '2026-12-01', fechaDevolucion: null },
  { id: 'pre-04', usuarioId: 'usr-04', libroId: 'lib-05', fechaPrestamo: '2026-12-02', fechaDevolucion: null },
  { id: 'pre-05', usuarioId: 'usr-05', libroId: 'lib-05', fechaPrestamo: '2026-12-05', fechaDevolucion: null },
  { id: 'pre-06', usuarioId: 'usr-06', libroId: 'lib-13', fechaPrestamo: '2026-12-06', fechaDevolucion: null },
  { id: 'pre-07', usuarioId: 'usr-07', libroId: 'lib-15', fechaPrestamo: '2026-12-07', fechaDevolucion: null },
  { id: 'pre-08', usuarioId: 'usr-08', libroId: 'lib-21', fechaPrestamo: '2026-12-08', fechaDevolucion: null },
  { id: 'pre-09', usuarioId: 'usr-01', libroId: 'lib-21', fechaPrestamo: '2026-12-09', fechaDevolucion: null },
  { id: 'pre-10', usuarioId: 'usr-03', libroId: 'lib-26', fechaPrestamo: '2026-12-10', fechaDevolucion: null },
  { id: 'pre-11', usuarioId: 'usr-02', libroId: 'lib-06', fechaPrestamo: '2026-11-10', fechaDevolucion: '2026-12-01' },
  { id: 'pre-12', usuarioId: 'usr-04', libroId: 'lib-30', fechaPrestamo: '2026-11-12', fechaDevolucion: '2026-11-28' },
  { id: 'pre-13', usuarioId: 'usr-05', libroId: 'lib-33', fechaPrestamo: '2026-11-15', fechaDevolucion: '2026-12-03' },
  { id: 'pre-14', usuarioId: 'usr-06', libroId: 'lib-15', fechaPrestamo: '2026-11-01', fechaDevolucion: '2026-11-18' },
  { id: 'pre-15', usuarioId: 'usr-07', libroId: 'lib-18', fechaPrestamo: '2026-11-05', fechaDevolucion: '2026-11-22' },
  { id: 'pre-16', usuarioId: 'usr-08', libroId: 'lib-22', fechaPrestamo: '2026-11-18', fechaDevolucion: '2026-12-05' },
  { id: 'pre-17', usuarioId: 'usr-01', libroId: 'lib-09', fechaPrestamo: '2026-10-20', fechaDevolucion: '2026-11-10' },
  { id: 'pre-18', usuarioId: 'usr-02', libroId: 'lib-35', fechaPrestamo: '2026-11-02', fechaDevolucion: '2026-11-20' },
];

// Fuente única de verdad: las copias prestadas se calculan a partir de los
// préstamos vigentes, garantizando consistencia entre REST y GraphQL.
export function contarCopiasPrestadas(libroId) {
  return prestamos.filter((p) => p.libroId === libroId && p.fechaDevolucion === null).length;
}

export function resumenLibro(libro) {
  const copiasPrestadas = contarCopiasPrestadas(libro.id);
  return {
    id: libro.id,
    titulo: libro.titulo,
    autor: libro.autor,
    isbn: libro.isbn,
    genero: libro.genero,
    anio: libro.anio,
    copiasTotales: libro.copiasTotales,
    copiasPrestadas,
    copiasDisponibles: libro.copiasTotales - copiasPrestadas,
  };
}

export function prestamosDeUsuario(usuarioId) {
  return prestamos
    .filter((p) => p.usuarioId === usuarioId)
    .map((p) => {
      const libro = libros.find((l) => l.id === p.libroId);
      return {
        id: p.id,
        fechaPrestamo: p.fechaPrestamo,
        fechaDevolucion: p.fechaDevolucion,
        activo: p.fechaDevolucion === null,
        libro: {
          id: libro.id,
          titulo: libro.titulo,
          autor: libro.autor,
          isbn: libro.isbn,
          genero: libro.genero,
        },
      };
    })
    .sort((a, b) => Number(b.activo) - Number(a.activo) || b.fechaPrestamo.localeCompare(a.fechaPrestamo));
}

export function prestamosActivosDeLibro(libroId) {
  return prestamos
    .filter((p) => p.libroId === libroId && p.fechaDevolucion === null)
    .map((p) => {
      const usuario = usuarios.find((u) => u.id === p.usuarioId);
      return {
        id: p.id,
        fechaPrestamo: p.fechaPrestamo,
        usuario: { id: usuario.id, nombre: usuario.nombre },
      };
    });
}
