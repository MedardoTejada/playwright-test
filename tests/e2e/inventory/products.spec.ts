import { test, expect } from '../../../src/fixtures/base.fixture';

/**
 * Suite de tests del inventario de productos.
 * Todos los tests requieren sesión activa — usan el fixture 'autenticado'.
 */
test.describe('Inventario de Productos', () => {
  test.beforeEach(async ({ autenticado, inventoryPage }) => {
    void autenticado;
    await inventoryPage.debeEstarCargada();
  });

  test('se muestran 6 productos en el inventario', async ({ inventoryPage }) => {
    const cantidad = await inventoryPage.contarProductos();
    expect(cantidad).toBe(6);
  });

  test('los productos se ordenan de A a Z por defecto', async ({ inventoryPage }) => {
    const nombres = await inventoryPage.obtenerNombresProductos();
    const ordenados = [...nombres].sort();
    expect(nombres).toEqual(ordenados);
  });

  test('se pueden ordenar productos de Z a A', async ({ inventoryPage }) => {
    await inventoryPage.ordenarPor('za');
    const nombres = await inventoryPage.obtenerNombresProductos();
    const ordenadosDesc = [...nombres].sort().reverse();
    expect(nombres).toEqual(ordenadosDesc);
  });

  test('se pueden ordenar productos por precio de menor a mayor', async ({ inventoryPage }) => {
    await inventoryPage.ordenarPor('lohi');
    const precios = await inventoryPage.obtenerPreciosProductos();
    const ordenados = [...precios].sort((a, b) => a - b);
    expect(precios).toEqual(ordenados);
  });

  test('se pueden ordenar productos por precio de mayor a menor', async ({ inventoryPage }) => {
    await inventoryPage.ordenarPor('hilo');
    const precios = await inventoryPage.obtenerPreciosProductos();
    const ordenados = [...precios].sort((a, b) => b - a);
    expect(precios).toEqual(ordenados);
  });

  test('agregar un producto actualiza el badge del carrito', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.agregarAlCarrito('Sauce Labs Backpack');
    await header.badgeDebeIndicar(1);
  });

  test('agregar múltiples productos actualiza el contador correctamente', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.agregarAlCarrito('Sauce Labs Backpack');
    await inventoryPage.agregarAlCarrito('Sauce Labs Bike Light');
    await header.badgeDebeIndicar(2);
  });

  test('al hacer click en un producto se abre su detalle', async ({ inventoryPage, page }) => {
    await inventoryPage.abrirDetalleProducto('Sauce Labs Backpack');
    await expect(page).toHaveURL(/inventory-item/);
  });
});
