import type { Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Page Object de la pantalla del carrito de compras.
 */
export class CartPage extends BasePage {
  private readonly itemCarrito = '.cart_item';
  private readonly nombreItemCarrito = '.inventory_item_name';
  private readonly botonCheckout = '[data-test="checkout"]';
  private readonly botonContinuarComprando = '[data-test="continue-shopping"]';
  private readonly botonEliminar = '[data-test^="remove"]';

  constructor(page: Page) {
    super(page);
  }

  /** Verifica que la página del carrito esté cargada */
  async debeEstarCargada(): Promise<void> {
    await this.assert.urlDebeContener('cart');
  }

  /**
   * Retorna la cantidad de items en el carrito.
   */
  async contarItems(): Promise<number> {
    return this.page.locator(this.itemCarrito).count();
  }

  /**
   * Retorna los nombres de los productos en el carrito.
   */
  async obtenerNombresItems(): Promise<string[]> {
    return this.page.locator(this.nombreItemCarrito).allInnerTexts();
  }

  /**
   * Elimina un producto del carrito por su nombre.
   * @param nombreProducto - Nombre del producto a eliminar
   */
  async eliminarItem(nombreProducto: string): Promise<void> {
    const item = this.page.locator(this.itemCarrito).filter({
      has: this.page.locator(this.nombreItemCarrito, { hasText: nombreProducto }),
    });
    await item.locator(this.botonEliminar).click();
  }

  /** Navega a la pantalla de checkout */
  async procederAlCheckout(): Promise<void> {
    await this.page.click(this.botonCheckout);
  }

  /** Regresa a la pantalla de inventario */
  async continuarComprando(): Promise<void> {
    await this.page.click(this.botonContinuarComprando);
  }
}
