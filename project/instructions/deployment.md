# Instrucciones de Despliegue 🚀

## Objetivo

Este documento detalla el proceso para poner nuestro proyecto **Aleida's Coffee** en producción. Al ser un proyecto basado en **HTML5, CSS3 y JavaScript vanilla**, no requiere de un proceso de compilación o build complejo. Los archivos fuente son directamente los que se sirven al usuario.

## Requisitos Previos

Antes de desplegar, asegúrate de que:

1.  **Rutas relativas:** Todas las referencias a imágenes, estilos y scripts utilicen rutas relativas consistentes.
2.  **Activos optimizados:** Las imágenes deben estar comprimidas para asegurar una carga rápida.
3.  **Cross-browser testing:** El sitio ha sido probado en los navegadores principales.

## Opciones de Despliegue

### 1. GitHub Pages (Recomendado)

Es la opción más sencilla si el código ya está en un repositorio de GitHub.

- Ve a la pestaña **Settings** de tu repositorio.
- En el menú lateral, selecciona **Pages**.
- En "Build and deployment", elige la rama `main` (o la principal) y la carpeta `/` (root).
- Haz clic en **Save**. En unos minutos, el sitio estará live.

### 2. Netlify / Vercel

Ambas plataformas ofrecen despliegue continuo mediante "Drag & Drop" o conexión con Git.

- **Netlify:** Simplemente arrastra la carpeta raíz del proyecto al panel de control de Netlify.
- **Vercel:** Usa el comando `vercel` en la terminal o conecta tu repositorio para despliegues automáticos al hacer `push`.

## Estructura de Archivos para Producción

Para este proyecto, los archivos esenciales para el servidor son:

- `index.html` (Punto de entrada)
- `index.css` (Estilos visuales)
- `index.js` (Lógica de interacción)
- Cualquier carpeta de activos (como `img/` o `assets/` si se añadieran).

## Verificación de Producción

Una vez desplegado, verifica:

- **HTTPS:** Que el sitio cargue con certificado de seguridad (SSL).
- **Enlaces:** Que todos los botones y links de navegación funcionen correctamente en el entorno real.
