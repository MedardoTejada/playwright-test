import type { Page } from '@playwright/test';
import { BasePage } from './base.page';
import type { SortOption } from '../types';

/**
 * Page Object de la pantalla de inventario (catálogo de productos).
 */
export class InventoryPage extends BasePage {
  private readonly productoItem = '.inventory_item';
  private readonly productoNombre = '.inventory_item_name';
  private readonly productoPrecio = '.inventory_item_price';
  private readonly botonAgregarCarrito = '[data-test^="add-to-cart"]';
  private readonly selectorOrden = '.product_sort_container';

  constructor(page: Page) {
    super(page);
  }

  /** Verifica que la página de inventario esté cargada */
  async debeEstarCargada(): Promise<void> {
    await this.assert.urlDebeContener('inventory');
    await this.wait.esperarVisible(this.productoItem);
  }

  /**
   * Retorna la cantidad de productos visibles en pantalla.
   */
  async contarProductos(): Promise<number> {
    return this.page.locator(this.productoItem).count();
  }

  /**
   * Agrega un producto al carrito por su nombre exacto.
   * @param nombreProducto - Nombre del producto tal como aparece en la UI
   */
  async agregarAlCarrito(nombreProducto: string): Promise<void> {
    const producto = this.page.locator(this.productoItem).filter({
      has: this.page.locator(this.productoNombre, { hasText: nombreProducto }),
    });
    await producto.locator(this.botonAgregarCarrito).click();
  }

  /**
   * Ordena los productos usando el selector de la UI.
   * @param opcion - Tipo de ordenamiento ('az' | 'za' | 'lohi' | 'hilo')
   */
  async ordenarPor(opcion: SortOption): Promise<void> {
    await this.page.selectOption(this.selectorOrden, opcion);
  }

  /**
   * Retorna los nombres de todos los productos visibles, en orden.
   */
  async obtenerNombresProductos(): Promise<string[]> {
    return this.page.locator(this.productoNombre).allInnerTexts();
  }

  /**
   * Retorna los precios de todos los productos visibles, como números.
   */
  async obtenerPreciosProductos(): Promise<number[]> {
    const textos = await this.page.locator(this.productoPrecio).allInnerTexts();
    return textos.map((precio) => parseFloat(precio.replace('$', '')));
  }

  /**
   * Abre el detalle de un producto haciendo click en su nombre.
   * @param nombreProducto - Nombre del producto
   */
  async abrirDetalleProducto(nombreProducto: string): Promise<void> {
    await this.page.locator(this.productoNombre, { hasText: nombreProducto }).click();
  }
}
