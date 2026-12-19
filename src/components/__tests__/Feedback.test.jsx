import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import LoadingSpinner from '../LoadingSpinner';
import ErrorMessage from '../ErrorMessage';
import StartupError from '../StartupError';
import AppErrorBoundary from '../AppErrorBoundary';
import { reloadPage } from '../../services/navigation';

jest.mock('../../services/navigation', () => ({
  reloadPage: jest.fn(),
}));

function Bomba() {
  throw new Error('explosión de prueba');
}

describe('LoadingSpinner', () => {
  test('usa el mensaje por defecto y el rol status', () => {
    render(<LoadingSpinner />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');
  });

  test('acepta un mensaje personalizado', () => {
    render(<LoadingSpinner message="Cargando libros..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros...');
  });
});

describe('ErrorMessage', () => {
  test('muestra el error y permite reintentar', () => {
    const onRetry = jest.fn();
    render(
      <MemoryRouter>
        <ErrorMessage error={{ message: 'Fallo del servidor', status: 500 }} onRetry={onRetry} />
      </MemoryRouter>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Fallo del servidor');
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test('oculta el botón de reintento ante un 404 o sin onRetry', () => {
    const { rerender } = render(
      <MemoryRouter>
        <ErrorMessage error={{ message: 'No existe', status: 404 }} onRetry={jest.fn()} />
      </MemoryRouter>
    );
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute('href', '/');

    rerender(
      <MemoryRouter>
        <ErrorMessage error={{ message: 'Fallo', status: 500 }} />
      </MemoryRouter>
    );
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
  });
});

describe('StartupError', () => {
  test('muestra título por defecto, personalizado y ejecuta onRetry', () => {
    const onRetry = jest.fn();
    const { rerender } = render(<StartupError message="Sin conexión" onRetry={onRetry} />);

    expect(screen.getByRole('heading', { name: 'No se pudo iniciar la aplicación' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Recargar página' }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(<StartupError title="Título propio" message="Mensaje" onRetry={onRetry} />);
    expect(screen.getByRole('heading', { name: 'Título propio' })).toBeInTheDocument();
  });
});

describe('AppErrorBoundary', () => {
  beforeEach(() => reloadPage.mockClear());

  test('renderiza a sus hijos cuando no hay error', () => {
    render(
      <AppErrorBoundary>
        <p>Contenido sano</p>
      </AppErrorBoundary>
    );
    expect(screen.getByText('Contenido sano')).toBeInTheDocument();
  });

  test('degrada a StartupError cuando un hijo lanza un error', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <AppErrorBoundary>
        <Bomba />
      </AppErrorBoundary>
    );

    expect(screen.getByRole('heading', { name: 'La aplicación encontró un problema' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Recargar página' }));
    expect(reloadPage).toHaveBeenCalledTimes(1);

    console.error.mockRestore();
  });
});
