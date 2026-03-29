import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { HeaderComponent } from '../components/header.component';
import { SidebarComponent } from '../components/sidebar.component';
import { Users } from '../data/users.data';

/**
 * Definición de los fixtures extendidos del framework.
 * Los fixtures son la forma idiomática de Playwright para inyectar dependencias en los tests.
 * Al centralizar la instanciación aquí, los tests no necesitan construir sus propias páginas.
 */
type AppFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  header: HeaderComponent;
  sidebar: SidebarComponent;
  /** Fixture que inicia sesión como usuario estándar antes del test */
  autenticado: void;
};

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  sidebar: async ({ page }, use) => {
    await use(new SidebarComponent(page));
  },

  /**
   * Fixture de autenticación.
   * Cualquier test que lo declare en su firma ya arranca con sesión iniciada.
   * Esto elimina el boilerplate de login en cada test de inventario/checkout.
   */
  autenticado: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.abrir();
    await loginPage.iniciarSesion(Users.standard);
    await use();
  },
});

export { expect } from '@playwright/test';
