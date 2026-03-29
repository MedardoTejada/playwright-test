# Framework de Automatización E2E — SauceDemo

Framework de automatización de pruebas end-to-end construido con Playwright y TypeScript. El sistema sujeto a prueba es [SauceDemo](https://www.saucedemo.com), una aplicación de e-commerce de demostración.

---

## Tecnologías

- [Playwright](https://playwright.dev/) — motor de automatización
- [TypeScript](https://www.typescriptlang.org/) — lenguaje tipado
- [Allure](https://docs.qameta.io/allure/) — reportes visuales

---

## Estructura del proyecto

```
playwright-test/
├── src/
│   ├── fixtures/        # Inyección de dependencias (Page Objects + estado compartido)
│   ├── pages/           # Page Object Model — una clase por pantalla
│   ├── components/      # Componentes UI reutilizables (header, sidebar)
│   ├── helpers/         # Helpers de espera y assertions
│   ├── data/            # Datos de prueba centralizados
│   └── types/           # Interfaces y tipos TypeScript
├── tests/
│   ├── smoke/           # Validaciones críticas de alto nivel
│   └── e2e/
│       ├── auth/        # Tests de autenticación
│       ├── inventory/   # Tests de catálogo de productos
│       └── checkout/    # Tests de carrito y flujo de compra
└── playwright.config.ts
```

---

## Instalación

```bash
# Instalar dependencias
npm install

# Instalar browsers
npx playwright install chromium
```

---

## Ejecución de tests

```bash
# Correr todos los tests
npm test

# Correr solo smoke tests
npm run test:smoke

# Correr solo tests e2e
npm run test:e2e

# Correr con el browser visible (modo headed)
npm run test:headed

# Correr en modo debug
npm run test:debug
```

---

## Reportes con Allure

```bash
# Generar el reporte después de correr los tests
npm run allure:generate

# Abrir el reporte en el browser
npm run allure:open

# Generar y abrir en un solo comando
npm run allure:serve
```

---

## Patrones de diseño aplicados

| Patrón | Implementación |
|---|---|
| **Page Object Model** | `src/pages/` — una clase por pantalla con sus selectores y acciones |
| **Component Object** | `src/components/` — header y sidebar como objetos reutilizables |
| **Fixture Pattern** | `src/fixtures/base.fixture.ts` — inyección de dependencias de Playwright |
| **Builder Pattern** | `src/data/` — construcción centralizada de datos de prueba |

---

## Cobertura de pruebas

| Suite | Casos cubiertos |
|---|---|
| Smoke | Carga de la app, login exitoso |
| Auth | Login válido/inválido, campos vacíos, logout |
| Inventory | Conteo de productos, ordenamiento, agregar al carrito |
| Checkout | Flujo completo, validaciones de formulario, eliminar del carrito |
