export function initUserLogic() {
    // 1. Recuperar los datos que guardamos al hacer login
    const savedData = sessionStorage.getItem('userData');
    
    if (!savedData) {
        document.getElementById('profile-name').innerText = "Debes iniciar sesión para ver esto.";
        return;
    }

    const user = JSON.parse(savedData);

    // 2. Inyectar los datos en el HTML
    document.getElementById('profile-name').innerText = user.nombre;
    document.getElementById('profile-email').innerText = user.correo;
    
    // 3. Modificar la interfaz según el rol
    const badge = document.getElementById('user-role-badge');
    const rolePanelTitle = document.getElementById('panel-title');
    const plateDisplay = document.getElementById('profile-plate');

    if (user.rol === 'arrendador') {
        badge.innerText = "Arrendador";
        badge.style.background = "var(--status-yellow)";
        badge.style.color = "black";
        
        rolePanelTitle.innerText = "Mis Espacios Registrados";
        plateDisplay.innerText = "Panel de arrendamiento en construcción";
    } else {
        badge.innerText = "Conductor";
        plateDisplay.innerText = user.patente;
    }
}