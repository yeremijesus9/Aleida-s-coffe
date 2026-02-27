# Estrategia de Testing 🧪

Este documento detalla cómo asegurar la calidad del código en **Aleida's Coffee** mediante pruebas automatizadas.

## 1. Tipos de Tests y Ubicación

### A. Tests Unitarios (Co-localizados)

Se utilizan para probar funciones aisladas (lógica de cálculo, formateadores, validadores).

- **Ubicación**: En la misma carpeta que el archivo que prueban.
- **Nombre**: `nombre-archivo.test.js`.
- **Ejemplo**:
  ```
  src/js/
  ├── validators.js
  └── validators.test.js
  ```

### B. Tests de Integración y E2E

Prueban cómo interactúan varios componentes o el flujo completo del usuario.

- **Ubicación**: Carpeta raíz `/tests/`.
- **Estructura**:
  ```
  Aleida-s-coffe/
  ├── tests/
  │   ├── integration/  # Pruebas de interacción con el back/db.json
  │   └── e2e/          # Flujos completos (Playwright/Cypress)
  └── ...
  ```

## 2. Testing con Backend (Mock API)

Al usar **JSON Server** en `back/`, las pruebas deben:

1.  Iniciar el servidor mock antes de las pruebas de integración.
2.  Validar que las peticiones `fetch` en el frontend manejen correctamente los datos de `db.json`.
3.  Asegurar que los errores de red (404, 500) se gestionen visualmente en la interfaz.

## 3. Herramientas Recomendadas

- **Jest**: Nuestro framework principal para tests unitarios y de integración.
- **Playwright/Cypress**: Para tests E2E que verifiquen el renderizado real en el navegador.

## 4. Comandos de Ejecución

Configura estos scripts en tu `package.json` raíz:

```bash
# Ejecutar todos los tests con Jest
npm test

# Ejecutar tests en modo observador (watch)
npm run test:watch
```

## 5. Criterios de Calidad

- **No se despliega sin pasar tests**: El flujo definido en `workflow.md` exige que los tests E2E pasen para dar una tarea por terminada.
- **Legibilidad**: Los tests deben servir como documentación del comportamiento esperado.
