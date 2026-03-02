/**
 * contact.js — Lógica de validación y envío del formulario de contacto
 */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const statusDiv = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Limpiar estados previos
        resetStatus();

        // Obtener datos
        const formData = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            message: form.message.value.trim()
        };

        // Validación
        let errors = false;

        if (formData.name.length < 2) {
            showError("name", "Por favor, introduce tu nombre.");
            errors = true;
        }

        if (!validateEmail(formData.email)) {
            showError("email", "Por favor, introduce un email válido.");
            errors = true;
        }

        if (formData.message.length < 10) {
            showError("message", "El mensaje debe tener al menos 10 caracteres.");
            errors = true;
        }

        if (errors) return;

        // Simulación de envío
        setLoading(true);

        try {
            // Simulamos un delay de red
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            console.log("Datos del formulario recibidos:", formData);
            
            showStatus("¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.", "success");
            form.reset();
        } catch (error) {
            showStatus("Hubo un problema al enviar el mensaje. Inténtalo de nuevo.", "error");
        } finally {
            setLoading(false);
        }
    });

    /**
     * Valida el formato del email
     */
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    /**
     * Muestra error en un campo específico
     */
    function showError(fieldId, message) {
        const errorEl = document.getElementById(`${fieldId}-error`);
        if (errorEl) errorEl.textContent = message;
        
        const input = document.getElementById(fieldId);
        if (input) input.style.borderColor = "#e63946";
    }

    /**
     * Resetea los mensajes de error y estilos
     */
    function resetStatus() {
        const errors = document.querySelectorAll(".error-msg");
        errors.forEach(el => el.textContent = "");
        
        const inputs = form.querySelectorAll("input, textarea");
        inputs.forEach(input => input.style.borderColor = "");

        statusDiv.className = "form-status";
        statusDiv.textContent = "";
    }

    /**
     * Muestra el estado general del envío
     */
    function showStatus(message, type) {
        statusDiv.textContent = message;
        statusDiv.className = `form-status ${type}`;
    }

    /**
     * Controla el estado visual del botón durante el envío
     */
    function setLoading(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.querySelector("span").textContent = "Enviando...";
            submitBtn.querySelector("i").className = "fas fa-spinner fa-spin";
        } else {
            submitBtn.disabled = false;
            submitBtn.querySelector("span").textContent = "Enviar Mensaje";
            submitBtn.querySelector("i").className = "fas fa-paper-plane";
        }
    }
});
