import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUsuarios as fetchUsuariosApi, ApiError } from '../../services/api';

export const fetchUsuarios = createAsyncThunk(
  'usuarios/fetchUsuarios',
  async (_, { signal, rejectWithValue }) => {
    try {
      return await fetchUsuariosApi({ signal });
    } catch (err) {
      if (err instanceof ApiError) return rejectWithValue({ message: err.message, status: err.status });
      throw err;
    }
  },
  {
    condition: (_, { getState }) => !getState().usuarios.usuarios,
  }
);

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: {
    usuarios: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsuarios.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsuarios.fulfilled, (state, action) => {
        state.loading = false;
        state.usuarios = action.payload;
      })
      .addCase(fetchUsuarios.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.loading = false;
        state.error = action.payload ?? { message: action.error.message, status: null };
      });
  },
});

export const selectUsuarios = (state) => state.usuarios;

export default usuariosSlice.reducer;
