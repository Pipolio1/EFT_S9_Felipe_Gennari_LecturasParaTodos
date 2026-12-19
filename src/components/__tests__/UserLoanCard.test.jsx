import { render, screen } from '@testing-library/react';
import UserLoanCard from '../UserLoanCard';

describe('UserLoanCard', () => {
  test('muestra los préstamos vigentes y las fechas de devolución', () => {
    const usuario = {
      id: 'usr-01',
      nombre: 'Valentina Rojas',
      prestamos: [
        {
          id: 'p1',
          activo: true,
          fechaPrestamo: '2026-12-09',
          fechaDevolucion: null,
          libro: { id: 'l1', titulo: 'El señor de los anillos', autor: 'J. R. R. Tolkien', isbn: '123' },
        },
        {
          id: 'p2',
          activo: false,
          fechaPrestamo: '2026-10-20',
          fechaDevolucion: '2026-11-10',
          libro: { id: 'l2', titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', isbn: '456' },
        },
      ],
    };

    render(<UserLoanCard usuario={usuario} />);

    expect(screen.getByRole('heading', { name: 'Valentina Rojas' })).toBeInTheDocument();
    expect(screen.getByText('1 libro en préstamo')).toBeInTheDocument();
    expect(screen.getByText('El señor de los anillos')).toBeInTheDocument();
    expect(screen.getByText('En préstamo')).toBeInTheDocument();
    expect(screen.getByText('2026-11-10')).toBeInTheDocument();
  });

  test('pluraliza la insignia y muestra estado vacío sin préstamos', () => {
    const { rerender } = render(
      <UserLoanCard
        usuario={{
          id: 'u1',
          nombre: 'Ana',
          prestamos: [
            { id: 'p1', activo: true, fechaPrestamo: '2026-12-01', libro: { titulo: 'A', autor: 'B', isbn: '1' } },
            { id: 'p2', activo: true, fechaPrestamo: '2026-12-02', libro: { titulo: 'C', autor: 'D', isbn: '2' } },
          ],
        }}
      />
    );
    expect(screen.getByText('2 libros en préstamo')).toBeInTheDocument();

    rerender(<UserLoanCard usuario={{ id: 'u1', nombre: 'Ana', prestamos: [] }} />);
    expect(screen.getByText('0 libros en préstamo')).toBeInTheDocument();
    expect(screen.getByText(/no registra préstamos/)).toBeInTheDocument();
  });
});
