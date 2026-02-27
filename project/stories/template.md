# Historia de Usuario

## ID

HU-CAF-001

## Título

Creación de la landing page de la cafetería Aleida's

## Descripción

**Como** desarrollador
**Quiero** crear la landing page de la cafetería Aleida's
**Para** disponer de una web moderna, responsive y estructurada que presente el negocio y sus servicios

## Criterios de Aceptación

### Escenario 1: Estructura por apartados

```gherkin
Dado que se han definido los apartados necesarios de la cafetería
Cuando se desarrolla cada apartado (hero, sobre nosotros, menú, horario, contacto)
Entonces cada apartado debe entregarse con su HTML, estilos CSS, comportamiento JS necesario y adaptaciones responsive comprobadas
Y la navegación entre apartados debe ser clara y funcional
```

### Escenario 2: Desarrollo incremental y pruebas continuas

```gherkin
Dado que se construye la página por entregables parciales
Cuando se termina cada entregable
Entonces se realizan pruebas en escritorio/tablet/móvil para verificar diseño, funcionalidad y accesibilidad antes de pasar al siguiente entregable
```

### Escenario 3: Integración y entrega final

```gherkin
Dado que todos los apartados están implementados y validados individualmente
Cuando se integran en el repositorio y se despliega la versión final
Entonces la web debe cargar sin errores, ser accesible, indexable (SEO básico) y funcionar correctamente en los dispositivos objetivo
```

## Notas

- El desarrollo es incremental: cada apartado se entrega completo (HTML + CSS + JS + responsive + pruebas) antes de avanzar. Ver flujo completo en `project/instructions/workflow.md`.
- **Nav y Footer son componentes separados**: viven en `src/components/` con CSS propio en `src/css/`. Se inyectan en `index.html` vía `fetch()` desde `main.js`.
- Las tareas se gestionan en `project/kanban.md`. No se inicia una tarea hasta que la anterior esté marcada como completada.
- Responsive y correcciones visuales se aplican y validan en cada tarea según la estrategia definida en `project/instructions/testing.md`.
- Mantener semántica HTML y buenas prácticas de accesibilidad (etiquetas ARIA mínimas cuando haga falta).
- Paleta de colores: tonos beige y marrón. Tipografías: **Playfair Display** (títulos) y **Plus Jakarta Sans** (cuerpo), ambas ya cargadas en `index.html`.
- El repositorio ya está inicializado (`.git`). Usar rama `dev` para desarrollo y `main` para producción. Commits claros por apartado.

## Estimación

M

## Prioridad

Alta

## Tareas

| Código        | Tarea             | Resumen               |
| :------------ | :---------------- | :-------------------- |
| HU-CAF-001-01 | Configuración     | Setup y ramas         |
| HU-CAF-001-02 | Hero              | Landing y CTA         |
| HU-CAF-001-03 | Sobre Nosotros    | Storytelling y layout |
| HU-CAF-001-04 | Menú              | Lista productos       |
| HU-CAF-001-05 | Horario           | Horario y hoy         |
| HU-CAF-001-06 | Contacto          | Form y validación     |
| HU-CAF-001-07 | Nav y Footer      | Componentes separados |
| HU-CAF-001-08 | Assets            | Optimización WebP     |
| HU-CAF-001-09 | SEO/Accesibilidad | Meta y ARIA           |
| HU-CAF-001-10 | Pruebas           | Tests dispositivos    |
| HU-CAF-001-11 | Despliegue        | Web online            |
| HU-CAF-001-12 | Documentación     | Guía técnica          |
| HU-CAF-001-13 | Cierre            | Validación final      |
