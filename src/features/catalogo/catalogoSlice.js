import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { fetchLibros as fetchLibrosApi, ApiError } from '../../services/api';
import { GENEROS } from '../../constants/generos';

export const fetchLibros = createAsyncThunk(
  'catalogo/fetchLibros',
  async (_, { signal, rejectWithValue }) => {
    try {
      return await fetchLibrosApi({ signal });
    } catch (err) {
      if (err instanceof ApiError) return rejectWithValue({ message: err.message, status: err.status });
      throw err;
    }
  },
  {
    condition: (_, { getState }) => !getState().catalogo.libros,
  }
);

const catalogoSlice = createSlice({
  name: 'catalogo',
  initialState: {
    libros: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLibros.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLibros.fulfilled, (state, action) => {
        state.loading = false;
        state.libros = action.payload;
      })
      .addCase(fetchLibros.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.loading = false;
        state.error = action.payload ?? { message: action.error.message, status: null };
      });
  },
});

export const selectCatalogo = (state) => state.catalogo;

export const selectGenerosResumen = createSelector(
  [selectCatalogo],
  ({ libros, loading }) => {
    const conteo = new Map();
    for (const libro of libros ?? []) {
      const prev = conteo.get(libro.genero) ?? { total: 0, disponibles: 0, prestadas: 0 };
      conteo.set(libro.genero, {
        total: prev.total + 1,
        disponibles: prev.disponibles + libro.copiasDisponibles,
        prestadas: prev.prestadas + libro.copiasPrestadas,
      });
    }
    return GENEROS.map((genero) => ({
      genero,
      ...(conteo.get(genero) ?? { total: 0, disponibles: 0, prestadas: 0 }),
    })).map((g) => ({ ...g, loading: loading && !libros }));
  }
);

export default catalogoSlice.reducer;
