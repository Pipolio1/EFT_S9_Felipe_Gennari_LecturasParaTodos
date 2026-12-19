import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchLibrosPorGenero as fetchLibrosPorGeneroApi, ApiError } from '../../services/graphql';
import { GENEROS, LIMITE_POR_GENERO } from '../../constants/generos';

export const fetchLibrosPorGenero = createAsyncThunk(
  'genero/fetchLibrosPorGenero',
  async (genero, { signal, rejectWithValue }) => {
    try {
      return await fetchLibrosPorGeneroApi(genero, LIMITE_POR_GENERO, { signal });
    } catch (err) {
      if (err instanceof ApiError) return rejectWithValue({ message: err.message, status: err.status });
      throw err;
    }
  }
);

const generoSlice = createSlice({
  name: 'genero',
  initialState: {
    generoSeleccionado: GENEROS[0],
    resultado: null,
    loading: false,
    error: null,
  },
  reducers: {
    setGeneroSeleccionado(state, action) {
      state.generoSeleccionado = action.payload;
      state.resultado = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLibrosPorGenero.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLibrosPorGenero.fulfilled, (state, action) => {
        state.loading = false;
        state.resultado = action.payload;
      })
      .addCase(fetchLibrosPorGenero.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.loading = false;
        state.error = action.payload ?? { message: action.error.message, status: null };
      });
  },
});

export const { setGeneroSeleccionado } = generoSlice.actions;
export const selectGenero = (state) => state.genero;

export default generoSlice.reducer;
