# Instrucciones del Proyecto: Aleida's Coffee

## **Propósito y Alcance**

Desarrollo de la landing page de **Aleida's Coffee**, una web estática construida con HTML5, CSS3 y JavaScript vanilla. El objetivo es crear un escaparate digital elegante que presente el negocio, su menú y facilite el contacto con los clientes. El proyecto se gestiona de forma incremental, entregando sección por sección según las historias de usuario en `stories/`.

## **Requerimientos del Negocio**

### **Estructura de Navegación (Menú Principal):**

El sitio cuenta con las siguientes secciones accesibles desde la navbar fija (`#main-header`):

1. **Inicio** (`#inicio`): Hero a pantalla completa con imagen de fondo, eslogan y botones CTA.
2. **Sobre nosotros** (`#sobre-nosotros`): Historia de la marca y conexión emocional.
3. **Menú** (`#menu`): Catálogo visual de café, bollería y desayunos.
4. **Horario** (`#horario`): Días y horas de apertura con indicador del día actual.
5. **Contacto** (`#contacto`): Formulario funcional con validación front-end.

### **Componentes Reutilizables (Nav y Footer):**

El **Nav** y el **Footer** son componentes independientes que viven fuera de `index.html`:

- Cada uno tiene su propio archivo HTML (`src/components/nav.html`, `src/components/footer.html`).
- Cada uno tiene su propio archivo CSS (`src/css/nav.css`, `src/css/footer.css`).
- Se inyectan dinámicamente en `index.html` mediante `fetch()` desde `src/js/main.js`.
- Esto permite reutilizarlos en futuras páginas sin duplicar código.

## **Estética y Diseño (Identidad Visual)**

Para asegurar un resultado coherente, se siguen estas pautas ya implementadas en `src/css/style.css`:

- **Paleta de Colores** (variables CSS):
  - `--primary-color: #d4a373` (Golden Coffee)
  - `--secondary-color: #fefae0` (Cream)
  - `--accent-color: #bc6c25` (Roast Brown)
  - `--dark-bg: #1a1a1a` (Matte Black)
- **Tipografía**:
  - Títulos: **Playfair Display** (`--font-heading`)
  - Cuerpo: **Plus Jakarta Sans** (`--font-body`)
- **Animaciones**: Transiciones suaves con `cubic-bezier`, fade-in con delays escalonados, efecto glassmorphism en header al hacer scroll.
- **Responsive**: Mobile-first con breakpoint principal en `760px`. Menú hamburguesa para móviles.

## **Normas de Comportamiento Esperado**

### **Prioridades:**

1. **Impacto Visual** — El diseño impresiona desde el primer segundo (hero full-screen, tipografía premium).
2. **Usabilidad** — Navegación con scroll suave (`scroll-behavior: smooth`), header sticky.
3. **Calidad de Código** — HTML semántico (`<header>`, `<main>`, `<section>`, `<footer>`), CSS con custom properties, JS modular.
4. **Componentización** — Nav y Footer separados en archivos propios (HTML + CSS), cargados por JS. Sin duplicación de código.

## **Flujo de Trabajo**

1. **Planificación**: Las tareas se definen en `stories/` (formato HU) y se gestionan en `kanban.md`.
2. **Desarrollo**: Cada sección se entrega completa (HTML + CSS + JS + responsive), ver `instructions/workflow.md`.
3. **Testing**: Validación en desktop/tablet/móvil antes de avanzar, ver `instructions/testing.md`.
4. **Despliegue**: GitHub Pages desde rama `main`, ver `instructions/deployment.md`.

## **Relación con Otros Componentes**

```
instructions.md (este archivo)
    ├── Estado del proyecto → kanban.md
    ├── Historias de usuario → stories/
    │   ├── template.md (HU madre: HU-CAF-001)
    │   └── HU-CAF-001-01.md ... HU-CAF-001-13.md (tareas individuales)
    └── Guías técnicas → instructions/
        ├── structure.md (estructura de carpetas)
        ├── workflow.md (ciclo de desarrollo)
        ├── testing.md (estrategia de pruebas)
        └── deployment.md (despliegue)
```

## **Filosofía del Proyecto**

- **Sostenibilidad Visual** — Diseño atemporal basado en paleta cálida y tipografía clásica.
- **Foco en el Cliente** — Cada elemento guía al visitante hacia el menú o el contacto.
- **Excelencia Técnica** — CSS con variables reutilizables, JS sin dependencias externas, HTML accesible.

> **Nota**: Este es el documento rector para Aleida's Coffee. Cualquier desviación de estos requerimientos debe ser consultada previamente.
