import { defineConfig, devices } from '@playwright/test';

/**
 * Configuración principal del framework de automatización.
 * Centraliza los parámetros de ejecución, ambientes y reporters.
 */
export default defineConfig({
  // Directorio donde se encuentran los tests
  testDir: './tests',

  // Ejecutar tests en paralelo dentro de cada archivo
  fullyParallel: true,

  // Fallar el build si hay tests con .only activos (útil en CI)
  forbidOnly: !!process.env['CI'],

  // Reintentos en caso de fallo (solo en CI)
  retries: process.env['CI'] ? 2 : 0,

  // Número de workers en paralelo
  workers: process.env['CI'] ? 1 : undefined,

  // Reporters configurados
  reporter: [
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],

  use: {
    // URL base del sistema sujeto a prueba
    baseURL: 'https://www.saucedemo.com',

    // Capturar screenshot solo cuando el test falla
    screenshot: 'only-on-failure',

    // Grabar video solo cuando el test falla
    video: 'on-first-retry',

    // Capturar trace en el primer reintento
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
