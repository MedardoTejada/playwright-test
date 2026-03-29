import type { Page } from '@playwright/test';
import { WaitHelper } from '../helpers/wait.helper';
import { AssertHelper } from '../helpers/assert.helper';

/**
 * Clase base de la que heredan todos los Page Objects.
 * Provee acceso a los helpers comunes y evita duplicar inicializaciones.
 */
export abstract class BasePage {
  protected readonly wait: WaitHelper;
  protected readonly assert: AssertHelper;

  constructor(protected readonly page: Page) {
    this.wait = new WaitHelper(page);
    this.assert = new AssertHelper(page);
  }

  /**
   * Navega a una ruta relativa a la baseURL configurada en playwright.config.ts
   * @param ruta - Ruta relativa, por ejemplo '/inventory.html'
   */
  async navegarA(ruta: string): Promise<void> {
    await this.page.goto(ruta);
  }

  /**
   * Retorna el título de la página actual.
   */
  async obtenerTitulo(): Promise<string> {
    return this.page.title();
  }
}
