import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Componente del header de SauceDemo.
 * Está presente en todas las páginas post-login, por lo que se extrae como componente reutilizable.
 */
export class HeaderComponent {
  private readonly iconoCarrito = '.shopping_cart_link';
  private readonly badgeCarrito = '.shopping_cart_badge';
  private readonly botonMenu = '#react-burger-menu-btn';

  constructor(private readonly page: Page) {}

  /** Navega al carrito haciendo click en el ícono */
  async irAlCarrito(): Promise<void> {
    await this.page.click(this.iconoCarrito);
  }

  /**
   * Retorna la cantidad de items indicada en el badge del carrito.
   * Retorna 0 si el badge no está visible.
   */
  async obtenerCantidadCarrito(): Promise<number> {
    const badge = this.page.locator(this.badgeCarrito);
    const esVisible = await badge.isVisible();
    if (!esVisible) return 0;
    const texto = await badge.innerText();
    return parseInt(texto, 10);
  }

  /**
   * Verifica que el badge del carrito muestre la cantidad esperada.
   * @param cantidadEsperada - Número de items que debe mostrar el badge
   */
  async badgeDebeIndicar(cantidadEsperada: number): Promise<void> {
    await expect(
      this.page.locator(this.badgeCarrito),
      `Se esperaba que el carrito indicara ${cantidadEsperada} items`
    ).toHaveText(String(cantidadEsperada));
  }

  /** Abre el menú lateral de navegación */
  async abrirMenu(): Promise<void> {
    await this.page.click(this.botonMenu);
  }
}
