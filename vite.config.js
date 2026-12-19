import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/EFT_S9_Felipe_Gennari_LecturasParaTodos/',
  plugins: [react(), tailwindcss()],
})
