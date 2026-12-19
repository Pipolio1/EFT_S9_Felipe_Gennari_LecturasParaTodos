import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl:
      process.env.CYPRESS_BASE_URL ??
      'http://localhost:5173/EFT_S9_Felipe_Gennari_LecturasParaTodos/',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: false,
    video: false,
  },
});
