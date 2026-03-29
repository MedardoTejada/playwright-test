import { test, expect } from '../../../src/fixtures/base.fixture';
import { CheckoutData } from '../../../src/data/products.data';

/**
 * Suite de tests del flujo de checkout.
 * Cubre el flujo completo de compra y los casos de validación del formulario.
 */
test.describe('Checkout', () => {
  /**
   * Antes de cada test: iniciar sesión y agregar un producto al carrito.
   * Esto garantiza que todos los tests de checkout partan desde el mismo estado.
   */
  test.beforeEach(async ({ autenticado, inventoryPage, header }) => {
    void autenticado;
    await inventoryPage.debeEstarCargada();
    await inventoryPage.agregarAlCarrito('Sauce Labs Backpack');
    await header.irAlCarrito();
  });

  test.describe('Carrito', () => {
    test('el producto agregado aparece en el carrito', async ({ cartPage }) => {
      await cartPage.debeEstarCargada();
      const nombres = await cartPage.obtenerNombresItems();
      expect(nombres).toContain('Sauce Labs Backpack');
    });

    test('se puede eliminar un producto del carrito', async ({ cartPage }) => {
      await cartPage.eliminarItem('Sauce Labs Backpack');
      const cantidad = await cartPage.contarItems();
      expect(cantidad).toBe(0);
    });
  });

  test.describe('Flujo completo de compra', () => {
    test('se puede completar una compra con datos válidos', async ({
      cartPage,
      checkoutPage,
    }) => {
      await cartPage.procederAlCheckout();
      await checkoutPage.stepOneDebeEstarCargado();

      await checkoutPage.completarFormulario(CheckoutData.valid);
      await checkoutPage.continuar();
      await checkoutPage.stepTwoDebeEstarCargado();

      await checkoutPage.terminar();
      await checkoutPage.confirmacionDebeEstarCargada();

      const mensaje = await checkoutPage.obtenerMensajeConfirmacion();
      expect(mensaje).toContain('Thank you for your order');
    });
  });

  test.describe('Validaciones del formulario de checkout', () => {
    test.beforeEach(async ({ cartPage }) => {
      await cartPage.procederAlCheckout();
    });

    test('continuar sin datos muestra error de nombre requerido', async ({ checkoutPage }) => {
      await checkoutPage.completarFormulario({ firstName: '', lastName: '', postalCode: '' });
      await checkoutPage.continuar();
      const error = await checkoutPage.obtenerErrorFormulario();
      expect(error).toContain('First Name is required');
    });

    test('continuar sin apellido muestra error de apellido requerido', async ({
      checkoutPage,
    }) => {
      await checkoutPage.completarFormulario({ firstName: 'Juan', lastName: '', postalCode: '' });
      await checkoutPage.continuar();
      const error = await checkoutPage.obtenerErrorFormulario();
      expect(error).toContain('Last Name is required');
    });

    test('continuar sin código postal muestra error', async ({ checkoutPage }) => {
      await checkoutPage.completarFormulario(CheckoutData.missingPostalCode);
      await checkoutPage.continuar();
      const error = await checkoutPage.obtenerErrorFormulario();
      expect(error).toContain('Postal Code is required');
    });
  });
});
