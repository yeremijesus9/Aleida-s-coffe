# Flujo de Trabajo (Workflow) 🔄

Este documento define el proceso estricto para desarrollar nuevas funcionalidades y mantener el proyecto **Aleida's Coffee**.

## 1. Gestión de Historias de Usuario (HU)

Cada nueva funcionalidad comienza con una Historia de Usuario en `project/stories/`.

### Análisis de la HU

- Leer la HU y sus **Criterios de Aceptación (CA)**.
- El Agente identifica los **Tests E2E** necesarios para validar cada CA.
- El Agente presenta el plan de pruebas al Humano para su validación administrativa.

### Descomposición

- El Humano divide la HU en **Tareas** lógicas en el `kanban.md`.
- No se comienza una tarea hasta que la anterior esté marcada como completada.

## 2. Ciclo de Desarrollo por Tarea

Para cada tarea individual, se sigue este ciclo:

### A. Preparación (Análisis y Diseño)

1. **Entendimiento**: El Agente explica qué funcionalidad concreta entregará la tarea.
2. **Plan Técnico**: El Agente propone qué cambios hará en `src/` y qué tests creará.
3. **Validación Humana**: El Humano aprueba o ajusta el diseño. **No se escribe código sin esta aprobación.**

### B. Implementación y Pruebas Locales

1. **Código**: Escribir lógica en `src/js/` o estilos en `src/css/` siguiendo `coding_style.md`.
2. **Mocking**: Si la tarea requiere datos, actualizar `back/db.json` para simular la API.
3. **Tests Unitarios/Integración**: Crear pruebas específicas para la lógica nueva.

### C. Verificación de Integración

1. **Ejecución de Tests**: El Agente ejecuta los tests relevantes.
2. **Validación Local**: Verificar visualmente abriendo el `index.html` (o mediante servidor local).
3. **Aprobación de Tarea**: El Humano marca la tarea como finalizada en el Kanban.

## 3. Cierre de la Historia de Usuario

Una vez todas las tareas de una HU están marcadas como finalizadas:

1. **E2E Full**: Ejecutar la suite completa de tests de extremo a extremo para esa HU.
2. **Definición de Hecho (DoD)**: La HU se mueve a "Done" solo si todos los tests pasan y el Humano da el visto bueno final.

## 4. Preparación para Producción

Antes de desplegar (según `deployment.md`):

1. Verificar que todas las rutas en `index.html` apunten correctamente a `src/`.
2. Asegurarse de que el `back/db.json` esté listo o se haya configurado el endpoint real.
