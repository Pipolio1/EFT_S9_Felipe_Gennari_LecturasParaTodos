import { render, screen, fireEvent } from '@testing-library/react';
import GenreFilter from '../GenreFilter';
import CopyBadge from '../CopyBadge';
import BorrowersList from '../BorrowersList';
import BookCard from '../BookCard';

describe('GenreFilter', () => {
  const generos = [
    { genero: 'Ficción', total: 6 },
    { genero: 'Poesía', total: 0 },
  ];

  test('marca el género activo y notifica al seleccionar otro', () => {
    const onSelect = jest.fn();
    render(<GenreFilter generos={generos} seleccionado="Ficción" onSelect={onSelect} />);

    expect(screen.getByRole('button', { name: 'Ficción (6)' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Poesía (0)' })).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(screen.getByRole('button', { name: 'Poesía (0)' }));
    expect(onSelect).toHaveBeenCalledWith('Poesía');
  });
});

describe('CopyBadge', () => {
  test('muestra las copias disponibles y prestadas', () => {
    render(<CopyBadge disponibles={3} prestadas={2} />);
    expect(screen.getByText('3 disponibles')).toBeInTheDocument();
    expect(screen.getByText('2 prestadas')).toBeInTheDocument();
  });

  test('avisa cuando no quedan copias disponibles', () => {
    render(<CopyBadge disponibles={0} prestadas={1} />);
    expect(screen.getByText('Sin copias disponibles')).toBeInTheDocument();
  });
});

describe('BorrowersList', () => {
  test('lista los usuarios con copias prestadas y su fecha', () => {
    render(
      <BorrowersList
        prestamos={[
          { id: 'p1', fechaPrestamo: '2026-12-01', usuario: { id: 'u1', nombre: 'Camila Soto' } },
        ]}
      />
    );
    expect(screen.getByText('Camila Soto')).toBeInTheDocument();
    expect(screen.getByText('2026-12-01')).toBeInTheDocument();
  });

  test('muestra un mensaje cuando nadie tiene copias prestadas', () => {
    render(<BorrowersList prestamos={[]} />);
    expect(screen.getByText(/Nadie tiene copias prestadas/)).toBeInTheDocument();
  });
});

describe('BookCard', () => {
  test('muestra los datos del libro, sus copias y quién lo tiene prestado', () => {
    const libro = {
      id: 'lib-13',
      titulo: 'Ubik',
      autor: 'Philip K. Dick',
      isbn: '978-84-900-1234-6',
      anio: 1969,
      copiasTotales: 1,
      copiasPrestadas: 1,
      copiasDisponibles: 0,
      prestamosActivos: [
        { id: 'pre-06', fechaPrestamo: '2026-12-06', usuario: { id: 'usr-06', nombre: 'Benjamín Castro' } },
      ],
    };

    render(<BookCard libro={libro} />);

    expect(screen.getByRole('heading', { name: 'Ubik' })).toBeInTheDocument();
    expect(screen.getByText('Philip K. Dick')).toBeInTheDocument();
    expect(screen.getByText(/978-84-900-1234-6/)).toBeInTheDocument();
    expect(screen.getByText('Sin copias disponibles')).toBeInTheDocument();
    expect(screen.getByText('Benjamín Castro')).toBeInTheDocument();
  });
});
