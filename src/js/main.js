/**
 * main.js — Orquestador de Aleida's Coffee
 * Solo se encarga de:
 * 1. Cargar componentes (Nav y Footer) via fetch()
 * 2. Inicializar los scripts de cada sección
 */

document.addEventListener("DOMContentLoaded", () => {
  // ─── Carga de componentes ─────────────────────────
  loadComponent("src/components/nav.html", "nav-container", initNav);
  loadComponent("src/components/footer.html", "footer-container", initSmoothScroll);

  // ─── Inicialización de utilidades ─────────────────
  initScrollReveal();
});

/**
 * Revela elementos al hacer scroll usando Intersection Observer.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Dejamos de observar una vez revelado si no queremos que se repita
          // revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/**
 * Carga un fragmento HTML en un contenedor y ejecuta un callback.
 * @param {string} url — Ruta al archivo HTML del componente.
 * @param {string} containerId — ID del contenedor donde inyectar.
 * @param {Function} [callback] — Función a ejecutar tras la inyección.
 */
async function loadComponent(url, containerId, callback) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Error cargando ${url}`);
    const html = await response.text();
    document.getElementById(containerId).innerHTML = html;
    if (callback) callback();
  } catch (error) {
    console.error(error);
  }
}
