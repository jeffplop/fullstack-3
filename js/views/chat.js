export function renderChat(container) {
    container.innerHTML = `
        <section class="view-content chat-layout">
            <div class="chat-sidebar glass-panel">
                <h3>Contactos</h3>
                <div class="contact-list">
                    <div class="contact-item active"><i class="fa-solid fa-robot"></i> Soporte Bot</div>
                    <div class="contact-item"><i class="fa-solid fa-user"></i> Cliente (Si eres ARR)</div>
                    <div class="contact-item"><i class="fa-solid fa-house"></i> ARR (Si eres cliente)</div>
                    <div class="contact-item empty">Vacío</div>
                </div>
            </div>
            
            <div class="chat-main glass-panel">
                <div class="chat-header">
                    <h3><i class="fa-solid fa-robot"></i> Soporte Bot</h3>
                    <p>En línea siempre</p>
                </div>
                <div class="chat-messages" id="chat-messages">
                    <div class="message received">
                        <p>¡Hola! Soy el Bot de Compartiendo Espacio. ¿En qué te puedo ayudar hoy?</p>
                    </div>
                </div>
                <div class="chat-input-area">
                    <input type="text" id="chat-input" placeholder="Escribe un mensaje aquí...">
                    <button class="btn-primary" id="btn-send-msg" style="width: 50px;"><i class="fa-solid fa-paper-plane"></i></button>
                </div>
            </div>
        </section>
    `;

    // Mini lógica para el bot
    const btnSend = document.getElementById('btn-send-msg');
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');

    btnSend.addEventListener('click', () => {
        if(input.value.trim() !== "") {
            messages.innerHTML += `<div class="message sent"><p>${input.value}</p></div>`;
            input.value = "";
            messages.scrollTop = messages.scrollHeight;
            
            setTimeout(() => {
                messages.innerHTML += `<div class="message received"><p>Nuestro equipo humano te responderá en breve. ¡Gracias por usar la Beta!</p></div>`;
                messages.scrollTop = messages.scrollHeight;
            }, 1000);
        }
    });
}