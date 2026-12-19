import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import catalogoReducer from './features/catalogo/catalogoSlice';
import generoReducer from './features/genero/generoSlice';
import usuariosReducer from './features/usuarios/usuariosSlice';
import App from './App';

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.5);
});

afterEach(() => {
  jest.restoreAllMocks();
});

function renderApp() {
  const store = configureStore({
    reducer: { catalogo: catalogoReducer, genero: generoReducer, usuarios: usuariosReducer },
  });
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
}

describe('App', () => {
  test('en / muestra el catálogo y permite navegar a Usuarios y préstamos', async () => {
    window.history.pushState({}, '', '/');
    renderApp();

    expect(
      await screen.findByRole('heading', { name: 'Catálogo de libros' })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Usuarios y préstamos' }));
    expect(
      await screen.findByRole('heading', { name: 'Usuarios y libros prestados' })
    ).toBeInTheDocument();
  });

  test('en una ruta desconocida muestra la página 404 y vuelve al catálogo', async () => {
    window.history.pushState({}, '', '/ruta-inexistente');
    renderApp();

    expect(await screen.findByRole('heading', { name: '404' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Volver al catálogo' }));
    expect(
      await screen.findByRole('heading', { name: 'Catálogo de libros' })
    ).toBeInTheDocument();
  });
});
