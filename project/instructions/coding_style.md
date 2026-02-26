# Guía de Estilo: Aleida's Coffee

## **Principios de Desarrollo**

- **Estética Premium**: Cada línea de código debe contribuir a una interfaz visualmente impactante y fluida.
- **Semántica y SEO**: Uso estricto de etiquetas HTML5 semánticas para garantizar accesibilidad e indexación.
- **Variables de Diseño**: Centralizar colores, fuentes y espaciados en variables CSS (`:root`) para mantener la coherencia de marca.

## **Convenciones de Código**

### **HTML**

- **ID Unívocos**: Usar IDs descriptivos para las secciones principales (ej. `#inicio`, `#menu`).
- **Accesibilidad**: Atributos `alt` obligatorios en imágenes y etiquetas `aria` donde sea necesario.

### **CSS (Vanilla CSS)**

- **Naming**: Usar nombres descriptivos y consistentes (ej. `.hero-content`, `.btn-primary`).
- **CSS Variables**: Utilizar las variables definidas en `:root` (ej. `var(--primary-color)`).
- **Responsive**: Diseño _Mobile-First_ usando `clamp()` y Media Queries para adaptabilidad total.

### **JavaScript (Vanilla JS)**

- **Interacción**: Foco en animaciones sutiles (`Intersection Observer`, transiciones CSS).
- **Clean Code**: Código modular, evitando la repetición y asegurando la carga rápida.

## **Recursos Visuales**

- **Imágenes**: Usar formatos modernos (WebP) y resoluciones optimizadas para web.
- **Iconografía**: Uso de FontAwesome o SVG integrados de forma limpia.

## **Filosofía del Código**

"El código detrás de Aleida's Coffee debe ser tan refinado como su café: limpio, eficiente y con atención al detalle."
