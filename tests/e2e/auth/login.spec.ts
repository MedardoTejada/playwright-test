import { test, expect } from '../../../src/fixtures/base.fixture';
import { Users } from '../../../src/data/users.data';

/**
 * Suite de tests de autenticación.
 * Cubre tanto flujos felices como escenarios negativos del login.
 */
test.describe('Autenticación', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.abrir();
  });

  test.describe('Login exitoso', () => {
    test('usuario estándar puede iniciar sesión', async ({ loginPage, page }) => {
      await loginPage.iniciarSesion(Users.standard);
      await expect(page).toHaveURL(/inventory/);
    });
  });

  test.describe('Login fallido', () => {
    test('usuario bloqueado recibe mensaje de error', async ({ loginPage }) => {
      await loginPage.iniciarSesion(Users.locked);
      await loginPage.errorDebeSerVisible();
      const mensaje = await loginPage.obtenerMensajeError();
      expect(mensaje).toContain('Sorry, this user has been locked out');
    });

    test('credenciales inválidas muestran mensaje de error', async ({ loginPage }) => {
      await loginPage.iniciarSesion(Users.invalid);
      await loginPage.errorDebeSerVisible();
      const mensaje = await loginPage.obtenerMensajeError();
      expect(mensaje).toContain('Username and password do not match');
    });

    test('login sin username muestra error de campo requerido', async ({ loginPage, page }) => {
      await loginPage.iniciarSesion({ username: '', password: 'secret_sauce' });
      await loginPage.errorDebeSerVisible();
      const mensaje = await loginPage.obtenerMensajeError();
      expect(mensaje).toContain('Username is required');
    });

    test('login sin password muestra error de campo requerido', async ({ loginPage }) => {
      await loginPage.iniciarSesion({ username: 'standard_user', password: '' });
      await loginPage.errorDebeSerVisible();
      const mensaje = await loginPage.obtenerMensajeError();
      expect(mensaje).toContain('Password is required');
    });
  });

  test.describe('Logout', () => {
    test('usuario puede cerrar sesión y regresa al login', async ({
      loginPage,
      sidebar,
      autenticado,
      page,
    }) => {
      void autenticado;
      await sidebar.cerrarSesion();
      await expect(page).toHaveURL('/');
      await expect(page.locator('#login-button')).toBeVisible();
    });
  });
});
