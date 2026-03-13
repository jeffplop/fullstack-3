export function initSupportLogic() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("¡Mensaje enviado con éxito! Nuestro equipo te contactará pronto.");
            e.target.reset(); // Limpia el formulario después de enviar
        });
    }
}