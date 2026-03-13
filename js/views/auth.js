import { navigateTo, showToast } from '../main.js';

export function initAuthLogic() {
    const btnLogin = document.getElementById('tab-login');
    const btnRegister = document.getElementById('tab-register');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const rutInput = document.getElementById('reg-rut');

    if (!btnLogin || !btnRegister) return;

    // --- LÓGICA DE PESTAÑAS VISUALES ---
    btnLogin.addEventListener('click', () => {
        btnLogin.classList.add('active'); btnRegister.classList.remove('active');
        formLogin.style.display = 'flex'; formRegister.style.display = 'none';
    });

    btnRegister.addEventListener('click', () => {
        btnRegister.classList.add('active'); btnLogin.classList.remove('active');
        formRegister.style.display = 'flex'; formLogin.style.display = 'none';
    });

    // --- FORMATEO AUTOMÁTICO DE RUT CHILENO (Solo Visual) ---
    rutInput.addEventListener('input', (e) => {
        let valor = e.target.value.replace(/[^0-9kK]/g, '').toUpperCase();
        if (valor.length <= 1) { e.target.value = valor; return; }
        const cuerpo = valor.slice(0, -1);
        const dv = valor.slice(-1);
        const cuerpoFormateado = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        e.target.value = `${cuerpoFormateado}-${dv}`;
    });

    // --- FUNCIÓN CENTRALIZADA DE LOGIN ---
    async function performLogin(correo, password) {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/login', {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ correo, password })
            });
            const data = await response.json();
            
            if (response.ok) {
                sessionStorage.setItem('userData', JSON.stringify({
                    nombre: data.usuario.nombre,
                    correo: correo,
                    rol: data.usuario.rol,
                    patente: data.usuario.patente
                }));

                document.querySelectorAll('.auth-required').forEach(el => el.style.display = 'flex');
                document.getElementById('btn-logout').style.display = 'flex';
                
                const rolBadge = data.usuario.rol === 'arrendador' 
                    ? '<span class="badge-beta" style="background:var(--status-yellow); color:black;">Arrendador</span>' 
                    : '<span style="font-size: 0.7rem; color: var(--text-muted);">Conductor</span>';

                document.getElementById('auth-menu').innerHTML = `
                    <div class="user-profile-mini">
                        <i class="fa-solid fa-circle-user fa-2x"></i>
                        <div>
                            <p style="color:white; margin:0; font-weight:bold;">${data.usuario.nombre}</p>
                            ${rolBadge}
                        </div>
                    </div>
                `;
                
                showToast(`¡Bienvenido, ${data.usuario.nombre}!`, "success");
                navigateTo('map'); 
            } else { 
                showToast(data.detail, "error"); 
            }
        } catch (e) { showToast("Error de conexión con el servidor.", "error"); }
    }

    // --- CONEXIÓN CON PYTHON: REGISTRO + AUTO-LOGIN ---
    formRegister.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const rawCorreo = document.getElementById('reg-correo').value;
        const rawPassword = document.getElementById('reg-password').value;
        
        // 🚨 LA SOLUCIÓN: Limpiamos los puntos del RUT antes de enviarlo
        // Esto convierte "21.684.345-1" en "21684345-1" silenciosamente.
        const rutLimpio = document.getElementById('reg-rut').value.replace(/\./g, '');

        const userData = {
            nombre_completo: document.getElementById('reg-nombre').value,
            rut: rutLimpio, // Enviamos la versión limpia al servidor
            correo: rawCorreo,
            password: rawPassword,
            patente: document.getElementById('reg-patente').value || "No registrada",
            rol: document.querySelector('input[name="rol"]:checked').value
        };

        try {
            const response = await fetch('http://127.0.0.1:8000/api/registro', {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(userData)
            });
            
            if (response.ok) {
                showToast("¡Cuenta creada exitosamente! Iniciando sesión...", "success");
                formRegister.reset(); 
                await performLogin(rawCorreo, rawPassword);
            } else { 
                const data = await response.json();
                showToast(data.detail, "error"); 
            }
        } catch (e) { showToast("Error de conexión con el servidor.", "error"); }
    });

    // --- CONEXIÓN CON PYTHON: LOGIN MANUAL ---
    formLogin.addEventListener('submit', async (e) => {
        e.preventDefault();
        const correo = document.getElementById('login-correo').value;
        const password = document.getElementById('login-password').value;
        await performLogin(correo, password);
    });
}