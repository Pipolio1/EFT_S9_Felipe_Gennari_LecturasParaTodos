import { configureStore } from '@reduxjs/toolkit';
import { http, HttpResponse } from 'msw';
import { graphql } from 'msw/graphql';
import { server } from '../../../jest.setup';
import catalogoReducer, {
  fetchLibros,
  selectGenerosResumen,
} from '../catalogo/catalogoSlice';
import generoReducer, {
  fetchLibrosPorGenero,
  setGeneroSeleccionado,
} from '../genero/generoSlice';
import usuariosReducer, { fetchUsuarios } from '../usuarios/usuariosSlice';

const api = graphql.link('*/graphql');

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.5);
});

afterEach(() => {
  jest.restoreAllMocks();
});

function makeStore() {
  return configureStore({
    reducer: { catalogo: catalogoReducer, genero: generoReducer, usuarios: usuariosReducer },
  });
}

describe('catalogoSlice', () => {
  test('carga los libros y calcula el resumen por género', async () => {
    const store = makeStore();
    await store.dispatch(fetchLibros());

    const { libros, loading, error } = store.getState().catalogo;
    expect(loading).toBe(false);
    expect(error).toBeNull();
    expect(libros).toHaveLength(35);

    const resumen = selectGenerosResumen(store.getState());
    const cf = resumen.find((g) => g.genero === 'Ciencia Ficción');
    const poesia = resumen.find((g) => g.genero === 'Poesía');
    expect(cf).toMatchObject({ total: 14, prestadas: 6 });
    expect(poesia.total).toBe(0);
  });

  test('no vuelve a consultar si el catálogo ya está en el store', async () => {
    const store = makeStore();
    await store.dispatch(fetchLibros());
    const spy = jest.spyOn(globalThis, 'fetch');

    await store.dispatch(fetchLibros());

    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  test('guarda el mensaje y estado del error cuando falla la carga', async () => {
    server.use(http.get('*/api/libros', () => new HttpResponse(null, { status: 500 })));
    const store = makeStore();

    await store.dispatch(fetchLibros());

    expect(store.getState().catalogo.error).toEqual({
      status: 500,
      message: 'El servidor tuvo un problema al responder. Inténtalo de nuevo en unos segundos.',
    });
  });
});

describe('generoSlice', () => {
  test('carga los libros del género y permite cambiar de género', async () => {
    const store = makeStore();
    await store.dispatch(fetchLibrosPorGenero('Ficción'));

    expect(store.getState().genero.resultado.totalEnGenero).toBe(6);

    store.dispatch(setGeneroSeleccionado('Fantasía'));
    expect(store.getState().genero.generoSeleccionado).toBe('Fantasía');
    expect(store.getState().genero.resultado).toBeNull();

    await store.dispatch(fetchLibrosPorGenero('Fantasía'));
    expect(store.getState().genero.resultado.libros).toHaveLength(5);
  });

  test('conserva el estado 404 cuando el género no existe', async () => {
    const store = makeStore();
    await store.dispatch(fetchLibrosPorGenero('Desconocido'));

    expect(store.getState().genero.error).toEqual({
      status: 404,
      message: 'No existe el género "Desconocido"',
    });
  });

  test('un error de red guarda el estado "network"', async () => {
    server.use(api.query('GetLibrosPorGenero', () => HttpResponse.error()));
    const store = makeStore();

    await store.dispatch(fetchLibrosPorGenero('Ficción'));

    expect(store.getState().genero.error).toMatchObject({ status: 'network' });
  });

  test('una petición abortada no registra error en el estado', async () => {
    const store = makeStore();
    const promise = store.dispatch(fetchLibrosPorGenero('Ficción'));
    promise.abort();
    await promise;

    expect(store.getState().genero.error).toBeNull();
  });
});

describe('usuariosSlice', () => {
  test('carga los usuarios y evita refetch si ya están en el store', async () => {
    const store = makeStore();
    await store.dispatch(fetchUsuarios());
    expect(store.getState().usuarios.usuarios).toHaveLength(8);

    const spy = jest.spyOn(globalThis, 'fetch');
    await store.dispatch(fetchUsuarios());
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  test('guarda el error cuando falla la carga de usuarios', async () => {
    server.use(http.get('*/api/usuarios', () => new HttpResponse(null, { status: 404 })));
    const store = makeStore();

    await store.dispatch(fetchUsuarios());

    expect(store.getState().usuarios.error).toEqual({
      status: 404,
      message: 'El recurso solicitado no existe en el catálogo.',
    });
  });
});
