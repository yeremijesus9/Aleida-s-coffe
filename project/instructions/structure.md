# Estructura del Proyecto 📂

## Principios

El proyecto organiza el código fuente dentro de una carpeta `src/` para mantener un estándar de industria, mientras que el punto de entrada `index.html` permanece en la raíz para facilitar el despliegue automático.

## Estructura Actual

```
Aleida-s-coffe/
├── index.html              # Punto de entrada principal
├── src/                    # Código fuente del Frontend
│   ├── components/         # Componentes HTML reutilizables
│   │   ├── nav.html        # Navbar (inyectado por JS)
│   │   └── footer.html     # Footer (inyectado por JS)
│   ├── css/                # Estilos visuales
│   │   ├── style.css       # Estilos globales y secciones
│   │   ├── nav.css         # Estilos exclusivos del Nav
│   │   └── footer.css      # Estilos exclusivos del Footer
│   ├── js/                 # Lógica JavaScript
│   │   ├── main.js         # Orquestador: carga componentes e inicia scripts
│   │   └── nav.js          # Scroll effect, menú móvil, smooth scroll
│   └── assets/             # Imágenes y recursos estáticos
├── back/                   # Servidor de datos (Mock API)
│   ├── db.json             # Base de datos JSON
│   └── package.json        # Configuración de JSON Server
├── project/                # Gestión y documentación
└── .gitignore              # Archivos ignorados
```

## Reglas de Organización

- **Directorio `src/`**: Todo el desarrollo de la interfaz debe vivir aquí.
- **Directorio `src/components/`**: Contiene los fragmentos HTML de Nav y Footer. Se cargan en `index.html` mediante `fetch()` en `main.js`.
- **Directorio `src/js/`**: Un archivo por sección. `main.js` es solo el orquestador. Los scripts de sección (`nav.js`, `menu.js`, etc.) se cargan en `index.html` antes de `main.js`.
- **Directorio `back/`**: Reservado para la lógica y datos del servidor mock.
- **Nomenclatura**: Usa nombres descriptivos en inglés para carpetas y archivos dentro de `src/`.
- **Despliegue**: Al subir el proyecto, las plataformas detectarán el `index.html` raíz y este cargará los recursos desde `src/`.
