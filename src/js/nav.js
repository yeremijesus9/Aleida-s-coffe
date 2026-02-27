/**
 * nav.js — Lógica exclusiva de la barra de navegación
 * - Efecto glassmorphism al hacer scroll
 * - Menú móvil (overlay con toggle de icono)
 * - Smooth scroll para enlaces internos
 */

/**
 * Inicializa todas las interacciones del Nav.
 * Se llama desde main.js tras cargar el componente nav.html.
 */
function initNav() {
  const header = document.getElementById("main-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  // Header scroll effect (glassmorphism)
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile menu toggle (overlay)
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    // Cambia el icono entre hamburguesa y X
    const icon = mobileMenuBtn.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
  });

  // Cerrar menú al pulsar un enlace
  navLinks.querySelectorAll(".nav-item").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      const icon = mobileMenuBtn.querySelector("i");
      icon.classList.add("fa-bars");
      icon.classList.remove("fa-times");
    });
  });

  // Smooth scroll para los enlaces del Nav
  initSmoothScroll();
}

/**
 * Smooth scroll para todos los enlaces internos (#).
 * Se reutiliza tras cargar Nav y Footer (ambos tienen anclas).
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });
}
