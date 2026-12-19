import { configureStore } from '@reduxjs/toolkit';
import catalogoReducer from '../features/catalogo/catalogoSlice';
import generoReducer from '../features/genero/generoSlice';
import usuariosReducer from '../features/usuarios/usuariosSlice';

export const store = configureStore({
  reducer: {
    catalogo: catalogoReducer,
    genero: generoReducer,
    usuarios: usuariosReducer,
  },
});
