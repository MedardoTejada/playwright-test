import type { Page } from '@playwright/test';
import { BasePage } from './base.page';
import type { UserCredentials } from '../types';

/**
 * Page Object de la pantalla de login.
 * Encapsula todos los selectores e interacciones de esta página.
 */
export class LoginPage extends BasePage {
  // Selectores de los elementos de la página
  private readonly usernameInput = '#user-name';
  private readonly passwordInput = '#password';
  private readonly loginButton = '#login-button';
  private readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  /** Navega directamente a la página de login */
  async abrir(): Promise<void> {
    await this.navegarA('/');
  }

  /**
   * Realiza el flujo completo de login con las credenciales indicadas.
   * @param credenciales - Username y password del usuario
   */
  async iniciarSesion(credenciales: UserCredentials): Promise<void> {
    await this.page.fill(this.usernameInput, credenciales.username);
    await this.page.fill(this.passwordInput, credenciales.password);
    await this.page.click(this.loginButton);
  }

  /**
   * Retorna el texto del mensaje de error visible en pantalla.
   * Útil para validar mensajes en tests negativos.
   */
  async obtenerMensajeError(): Promise<string> {
    await this.wait.esperarVisible(this.errorMessage);
    return this.page.locator(this.errorMessage).innerText();
  }

  /** Verifica que el mensaje de error sea visible */
  async errorDebeSerVisible(): Promise<void> {
    await this.assert.elementoDebeSerVisible(this.errorMessage, 'mensaje de error');
  }
}
