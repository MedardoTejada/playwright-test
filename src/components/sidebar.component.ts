import type { Page } from '@playwright/test';

/**
 * Componente del menú lateral (sidebar) de SauceDemo.
 * Permite navegar entre secciones y cerrar sesión desde cualquier página.
 */
export class SidebarComponent {
  private readonly botonMenu = '#react-burger-menu-btn';
  private readonly botonCerrarMenu = '#react-burger-cross-btn';
  private readonly botonLogout = '#logout_sidebar_link';
  private readonly botonInventario = '#inventory_sidebar_link';
  private readonly botonResetApp = '#reset_sidebar_link';
  private readonly menuContenedor = '.bm-menu-wrap';

  constructor(private readonly page: Page) {}

  /** Abre el menú lateral si no está abierto */
  async abrir(): Promise<void> {
    await this.page.click(this.botonMenu);
    await this.page.locator(this.menuContenedor).waitFor({ state: 'visible' });
  }

  /** Cierra el menú lateral */
  async cerrar(): Promise<void> {
    await this.page.click(this.botonCerrarMenu);
    await this.page.locator(this.menuContenedor).waitFor({ state: 'hidden' });
  }

  /** Cierra la sesión del usuario actual */
  async cerrarSesion(): Promise<void> {
    await this.abrir();
    await this.page.click(this.botonLogout);
  }

  /** Navega a la pantalla de inventario desde el menú */
  async irAlInventario(): Promise<void> {
    await this.abrir();
    await this.page.click(this.botonInventario);
  }

  /** Resetea el estado de la aplicación (limpia carrito y selecciones) */
  async resetearApp(): Promise<void> {
    await this.abrir();
    await this.page.click(this.botonResetApp);
    await this.cerrar();
  }
}
