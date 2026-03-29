/**
 * Tipos e interfaces globales del framework.
 * Centralizar los tipos evita duplicación y facilita el mantenimiento.
 */

/** Credenciales de un usuario de prueba */
export interface UserCredentials {
  username: string;
  password: string;
}

/** Representación de un producto en el inventario */
export interface Product {
  name: string;
  description: string;
  price: number;
}

/** Datos del formulario de checkout */
export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Opciones de ordenamiento disponibles en el inventario */
export type SortOption =
  | 'az'       // Nombre: A a Z
  | 'za'       // Nombre: Z a A
  | 'lohi'     // Precio: menor a mayor
  | 'hilo';    // Precio: mayor a menor
