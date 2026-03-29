import type { UserCredentials } from '../types';

/**
 * Datos de usuarios de prueba para SauceDemo.
 * Centralizar los datos evita hardcodear credenciales en los tests.
 */
export const Users: Record<string, UserCredentials> = {
  /** Usuario estándar con acceso completo */
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },

  /** Usuario bloqueado — no puede iniciar sesión */
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },

  /** Usuario con problemas de performance en la UI */
  problemPerformance: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },

  /** Usuario con credenciales inválidas — para tests negativos */
  invalid: {
    username: 'usuario_invalido',
    password: 'password_invalida',
  },
};
