import type { Page } from '@playwright/test';

/**
 * Helpers de espera reutilizables.
 * Centralizar las esperas evita que cada Page Object maneje tiempos de forma inconsistente.
 */
export class WaitHelper {
  constructor(private readonly page: Page) {}

  /**
   * Espera a que un elemento sea visible en pantalla.
   * @param selector - Selector CSS o de texto del elemento
   * @param timeout - Tiempo máximo de espera en milisegundos (default: 5000)
   */
  async esperarVisible(selector: string, timeout = 5000): Promise<void> {
    // Usamos .first() para evitar el strict mode de Playwright cuando el selector
    // puede resolver múltiples elementos (por ejemplo, una lista de productos)
    await this.page.locator(selector).first().waitFor({ state: 'visible', timeout });
  }

  /**
   * Espera a que un elemento desaparezca del DOM.
   * @param selector - Selector del elemento a esperar
   * @param timeout - Tiempo máximo de espera en milisegundos (default: 5000)
   */
  async esperarOculto(selector: string, timeout = 5000): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  /**
   * Espera a que la URL del navegador contenga el texto indicado.
   * Útil para validar navegaciones sin depender de elementos específicos.
   * @param urlParcial - Fragmento de URL esperado
   * @param timeout - Tiempo máximo de espera en milisegundos (default: 5000)
   */
  async esperarUrl(urlParcial: string, timeout = 5000): Promise<void> {
    await this.page.waitForURL(`**${urlParcial}**`, { timeout });
  }

  /**
   * Espera a que la red esté inactiva (sin requests pendientes).
   * Útil después de acciones que disparan llamadas a la API.
   * @param timeout - Tiempo máximo de espera en milisegundos (default: 10000)
   */
  async esperarRedInactiva(timeout = 10000): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }
}
