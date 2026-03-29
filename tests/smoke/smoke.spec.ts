import { test, expect } from '../../src/fixtures/base.fixture';

/**
 * Suite de smoke tests.
 * Validan que las funciones críticas del sistema estén operativas.
 * Son los primeros en correr: si fallan, no tiene sentido ejecutar el resto.
 */
test.describe('Smoke Tests — SauceDemo', () => {
  test('la aplicación carga y muestra la pantalla de login', async ({ loginPage, page }) => {
    await loginPage.abrir();
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('un usuario válido puede iniciar sesión y acceder al inventario', async ({
    loginPage,
    inventoryPage,
    autenticado,
  }) => {
    // El fixture 'autenticado' ya ejecutó el login, solo validamos el resultado
    void autenticado;
    await inventoryPage.debeEstarCargada();
  });
});
