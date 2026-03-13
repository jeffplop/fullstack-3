export function renderUser(container) {
    container.innerHTML = `
        <section class="view-content dashboard-view">
            <div class="dashboard-header"><h2>Mi Perfil y Vehículos</h2></div>
            <div class="glass-panel">
                <h3>Mis Vehículos Registrados</h3>
                <div class="vehicle-card">
                    <i class="fa-solid fa-car-side fa-2x"></i>
                    <div><h4>Toyota Yaris - 2020</h4><p>Patente: <strong>AB-CD-12</strong></p></div>
                    <button class="btn-outline">Editar</button>
                </div>
            </div>
            <div class="glass-panel mt-2">
                <h3>Historial de Estacionamientos</h3>
                <table class="data-table">
                    <tr><th>Fecha</th><th>Ubicación</th><th>Estado</th><th>Costo</th></tr>
                    <tr><td>12/03/2026</td><td>Mall Plaza Central</td><td><span class="badge green">Completado</span></td><td>$2.500</td></tr>
                </table>
            </div>
        </section>
    `;
}

export function renderAdmin(container) {
    container.innerHTML = `
        <section class="view-content dashboard-view">
            <div class="dashboard-header"><h2>Centro de Monitoreo Admin</h2></div>
            <div class="stats-grid admin-stats">
                <div class="glass-panel stat-card"><i class="fa-solid fa-users"></i><h3>Usuarios Totales</h3><h2>1,245</h2></div>
                <div class="glass-panel stat-card"><i class="fa-solid fa-money-bill-trend-up"></i><h3>Ingresos del Mes</h3><h2>$450.000</h2></div>
                <div class="glass-panel stat-card"><i class="fa-solid fa-triangle-exclamation"></i><h3>Denuncias</h3><h2 style="color: red;">3</h2></div>
            </div>
        </section>
    `;
}