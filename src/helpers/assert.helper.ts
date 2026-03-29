import { expect, type Page } from '@playwright/test';

/**
 * Helpers de assertion con mensajes descriptivos en español.
 * Mejora la legibilidad de los fallos en el reporte sin repetir lógica en cada test.
 */
export class AssertHelper {
  constructor(private readonly page: Page) {}

  /**
   * Verifica que la URL actual contenga el fragmento indicado.
   * @param urlEsperada - Fragmento de URL esperado
   */
  async urlDebeContener(urlEsperada: string): Promise<void> {
    await expect(this.page, `Se esperaba que la URL contuviera: ${urlEsperada}`).toHaveURL(
      new RegExp(urlEsperada)
    );
  }

  /**
   * Verifica que un elemento sea visible en pantalla.
   * @param selector - Selector del elemento
   * @param descripcion - Descripción legible del elemento para el mensaje de error
   */
  async elementoDebeSerVisible(selector: string, descripcion: string): Promise<void> {
    await expect(
      this.page.locator(selector),
      `Se esperaba que el elemento "${descripcion}" fuera visible`
    ).toBeVisible();
  }

  /**
   * Verifica que un elemento contenga el texto indicado.
   * @param selector - Selector del elemento
   * @param textoEsperado - Texto que debe contener el elemento
   * @param descripcion - Descripción legible del elemento para el mensaje de error
   */
  async elementoDebeContenerTexto(
    selector: string,
    textoEsperado: string,
    descripcion: string
  ): Promise<void> {
    await expect(
      this.page.locator(selector),
      `Se esperaba que "${descripcion}" contuviera el texto: ${textoEsperado}`
    ).toContainText(textoEsperado);
  }

  /**
   * Verifica que un elemento no sea visible en pantalla.
   * @param selector - Selector del elemento
   * @param descripcion - Descripción legible del elemento para el mensaje de error
   */
  async elementoNoDebeSerVisible(selector: string, descripcion: string): Promise<void> {
    await expect(
      this.page.locator(selector),
      `Se esperaba que el elemento "${descripcion}" no fuera visible`
    ).not.toBeVisible();
  }
}
