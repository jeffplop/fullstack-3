import { initMapLogic } from './views/map.js';
import { initAuthLogic } from './views/auth.js';
import { initSupportLogic } from './views/support.js';
import { initUserLogic } from './views/user.js'; // Nuevo!

const routes = { 
    'map': initMapLogic,
    'auth': initAuthLogic,
    'support': initSupportLogic,
    'user': initUserLogic
};

// --- INNOVACIÓN: SISTEMA DE NOTIFICACIONES ---
export function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    // Desaparece sola después de 3.5 segundos
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300); // Espera a que termine la transición para borrarla del HTML
    }, 3500);
}

export async function navigateTo(viewId) {
    const appRoot = document.getElementById('app-root');
    
    document.querySelectorAll('.nav-btn, .btn-outline').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-link="${viewId}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    try {
        const response = await fetch(`templates/${viewId}.html`);
        if (!response.ok) throw new Error(`Plantilla ${viewId}.html no encontrada`);
        
        const htmlContent = await response.text();
        appRoot.style.animation = 'none';
        appRoot.innerHTML = htmlContent; 
        setTimeout(() => appRoot.style.animation = 'fadeIn 0.4s ease forwards', 10);

        if (routes[viewId]) {
            routes[viewId]();
        }
    } catch (error) {
        console.error("Error cargando la vista:", error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-link]').forEach(btn => {
        btn.addEventListener('click', (e) => navigateTo(e.currentTarget.getAttribute('data-link')));
    });

    document.getElementById('btn-logout').addEventListener('click', () => {
        showToast("Has cerrado sesión exitosamente.", "success");
        
        document.querySelectorAll('.auth-required').forEach(el => el.style.display = 'none');
        document.getElementById('btn-logout').style.display = 'none';
        
        document.getElementById('auth-menu').innerHTML = `<button data-link="auth" class="btn-outline"><i class="fa-solid fa-user"></i> Ingresar / Registro</button>`;
        document.querySelector('#auth-menu button').addEventListener('click', () => navigateTo('auth'));
        
        // Limpiamos los datos guardados del usuario al salir
        sessionStorage.removeItem('userData');
        
        navigateTo('map');
    });

    navigateTo('map'); 
});