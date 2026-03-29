import type { Page } from '@playwright/test';
import { BasePage } from './base.page';
import type { CheckoutInfo } from '../types';

/**
 * Page Object de las pantallas de checkout (información, resumen y confirmación).
 * SauceDemo tiene 3 pasos: Step One (datos) → Step Two (resumen) → Complete.
 */
export class CheckoutPage extends BasePage {
  // Step One: formulario de datos personales
  private readonly campoNombre = '[data-test="firstName"]';
  private readonly campoApellido = '[data-test="lastName"]';
  private readonly campoCodigoPostal = '[data-test="postalCode"]';
  private readonly botonContinuar = '[data-test="continue"]';
  private readonly errorFormulario = '[data-test="error"]';

  // Step Two: resumen del pedido
  private readonly botonTerminar = '[data-test="finish"]';
  private readonly subtotalLabel = '.summary_subtotal_label';
  private readonly taxLabel = '.summary_tax_label';
  private readonly totalLabel = '.summary_total_label';

  // Complete: confirmación
  private readonly mensajeConfirmacion = '.complete-header';
  private readonly iconoConfirmacion = '.pony_express';

  constructor(page: Page) {
    super(page);
  }

  /** Verifica que el Step One esté cargado */
  async stepOneDebeEstarCargado(): Promise<void> {
    await this.assert.urlDebeContener('checkout-step-one');
  }

  /** Verifica que el Step Two esté cargado */
  async stepTwoDebeEstarCargado(): Promise<void> {
    await this.assert.urlDebeContener('checkout-step-two');
  }

  /** Verifica que la confirmación esté cargada */
  async confirmacionDebeEstarCargada(): Promise<void> {
    await this.assert.urlDebeContener('checkout-complete');
  }

  /**
   * Completa el formulario de Step One con los datos indicados.
   * @param datos - Información del comprador
   */
  async completarFormulario(datos: CheckoutInfo): Promise<void> {
    await this.page.fill(this.campoNombre, datos.firstName);
    await this.page.fill(this.campoApellido, datos.lastName);
    await this.page.fill(this.campoCodigoPostal, datos.postalCode);
  }

  /** Envía el formulario del Step One */
  async continuar(): Promise<void> {
    await this.page.click(this.botonContinuar);
  }

  /** Finaliza la orden desde el Step Two */
  async terminar(): Promise<void> {
    await this.page.click(this.botonTerminar);
  }

  /**
   * Retorna el texto del error de validación del formulario.
   */
  async obtenerErrorFormulario(): Promise<string> {
    await this.wait.esperarVisible(this.errorFormulario);
    return this.page.locator(this.errorFormulario).innerText();
  }

  /**
   * Retorna el texto del mensaje de confirmación final.
   */
  async obtenerMensajeConfirmacion(): Promise<string> {
    await this.wait.esperarVisible(this.mensajeConfirmacion);
    return this.page.locator(this.mensajeConfirmacion).innerText();
  }

  /**
   * Retorna el total final del pedido como número.
   */
  async obtenerTotal(): Promise<number> {
    const texto = await this.page.locator(this.totalLabel).innerText();
    const match = texto.match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  }
}
