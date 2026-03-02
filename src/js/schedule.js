/**
 * schedule.js — Lógica para destacar el día actual en el horario
 */

document.addEventListener("DOMContentLoaded", () => {
    highlightCurrentDay();
});

/**
 * Detecta el día de la semana y añade una clase al elemento correspondiente
 */
function highlightCurrentDay() {
    const today = new Date().getDay(); // 0 (Dom) a 6 (Sab)
    
    // Buscamos el elemento con el atributo data-day correspondiente
    const currentDayElement = document.querySelector(`.schedule-item[data-day="${today}"]`);
    
    if (currentDayElement) {
        currentDayElement.classList.add("current-day");
        
        // Opcional: Añadir un pequeño label de "Hoy"
        const daySpan = currentDayElement.querySelector(".day");
        if (daySpan) {
            daySpan.innerHTML += ' <span style="font-size: 0.7rem; vertical-align: middle; text-transform: uppercase; margin-left: 10px; padding: 2px 6px; background: var(--primary-color); color: #1a1a1a; border-radius: 2px;">Hoy</span>';
        }
    }
}
