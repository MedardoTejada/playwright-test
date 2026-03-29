import type { CheckoutInfo, Product } from '../types';

/**
 * Datos de productos y checkout para los tests de flujo de compra.
 */
export const Products: Record<string, Product> = {
  backpack: {
    name: 'Sauce Labs Backpack',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack',
    price: 29.99,
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    description: "A red light isn't the desired state in testing but it works",
    price: 9.99,
  },
};

/** Datos válidos para completar el formulario de checkout */
export const CheckoutData: Record<string, CheckoutInfo> = {
  valid: {
    firstName: 'Juan',
    lastName: 'Pérez',
    postalCode: '12345',
  },
  missingPostalCode: {
    firstName: 'Ana',
    lastName: 'López',
    postalCode: '',
  },
};
