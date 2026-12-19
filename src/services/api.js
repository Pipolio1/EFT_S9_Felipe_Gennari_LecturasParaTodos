import { fetchJson, ApiError } from './httpClient';

const API_BASE = `${import.meta.env.BASE_URL}api`;

export { ApiError };

export function fetchLibros(options) {
  return fetchJson(`${API_BASE}/libros`, options);
}

export function fetchUsuarios(options) {
  return fetchJson(`${API_BASE}/usuarios`, options);
}
