export async function initMapLogic() {
    // 1. OPTIMIZACIÓN DE RENDIMIENTO: preferCanvas hace que el mapa vaya súper fluido
    const map = L.map('real-map', { preferCanvas: true }).setView([-33.383, -70.675], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { 
        attribution: '© OpenStreetMap' 
    }).addTo(map);
    
    const markersLayer = L.layerGroup().addTo(map);
    let allParkingLots = [];

    // Lógica del botón GPS
    document.getElementById('btn-gps').addEventListener('click', () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(position => {
                map.flyTo([position.coords.latitude, position.coords.longitude], 15, { animate: true, duration: 1 });
            }, () => alert("Activa el GPS en tu navegador."));
        }
    });

    // Función para renderizar
    function renderMarkersAndList(data) {
        markersLayer.clearLayers();
        const listContainer = document.getElementById('arrendadores-list');
        listContainer.innerHTML = ''; 

        if(data.length === 0) {
            listContainer.innerHTML = '<p style="color:var(--text-muted)">No se encontraron resultados.</p>';
            return;
        }

        data.forEach(lot => {
            const color = lot.occupiedSpots / lot.totalSpots > 0.8 ? 'red' : 'green';
            // Renderizado optimizado
            const marker = L.circleMarker([lot.lat, lot.lng], { color: color, radius: 8, fillOpacity: 0.8, weight: 2 });
            marker.bindPopup(`<b>${lot.name}</b><br>Arrendador: ${lot.owner}<br>Libres: ${lot.totalSpots - lot.occupiedSpots}`);
            markersLayer.addLayer(marker);

            const card = document.createElement('div');
            card.className = 'arrendador-card';
            card.innerHTML = `
                <h4>${lot.owner} <span style="color: var(--status-yellow);">${lot.rating}</span></h4>
                <p><i class="fa-solid fa-map-pin"></i> ${lot.name}</p>
                <p style="font-size: 0.8rem; color: var(--status-green);">Libres: ${lot.totalSpots - lot.occupiedSpots}</p>
                <button class="btn-outline btn-fly" style="padding: 5px; font-size: 0.8rem; margin-top: 5px;">Ver lugar</button>
            `;
            
            card.querySelector('.btn-fly').addEventListener('click', () => {
                // Vuelo ligeramente más rápido para no marear ni trabar
                map.flyTo([lot.lat, lot.lng], 16, { animate: true, duration: 1 });
                setTimeout(() => marker.openPopup(), 1000);
            });

            listContainer.appendChild(card);
        });
    }

    try {
        const response = await fetch('http://127.0.0.1:8000/api/estacionamientos');
        allParkingLots = await response.json();
        renderMarkersAndList(allParkingLots);

        // 2. OPTIMIZACIÓN DEL BUSCADOR: "Debounce" (evita que busque en cada microsegundo)
        let timeout = null;
        document.getElementById('map-search-input').addEventListener('input', (e) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                const query = e.target.value.toLowerCase();
                const filtrados = allParkingLots.filter(lot => 
                    lot.name.toLowerCase().includes(query) || 
                    lot.owner.toLowerCase().includes(query)
                );
                renderMarkersAndList(filtrados);
            }, 300); // Espera 300ms después de dejar de teclear para buscar
        });

    } catch (error) {
        document.getElementById('arrendadores-list').innerHTML = `<p style="color: red;">Error conectando al servidor en vivo.</p>`;
    }
}