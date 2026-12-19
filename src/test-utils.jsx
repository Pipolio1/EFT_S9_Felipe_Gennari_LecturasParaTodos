import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router';
import catalogoReducer from './features/catalogo/catalogoSlice';
import generoReducer from './features/genero/generoSlice';
import usuariosReducer from './features/usuarios/usuariosSlice';

export function renderWithProviders(ui, { route = '/', preloadedState, ...options } = {}) {
  const store = configureStore({
    reducer: { catalogo: catalogoReducer, genero: generoReducer, usuarios: usuariosReducer },
    preloadedState,
  });

  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>,
      options
    ),
  };
}
