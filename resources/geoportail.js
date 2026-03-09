/* ============================================
   GÉOPORTAIL COMMUNAL - SCRIPT PRINCIPAL
   ============================================ */

// Variables globales
let geoportailPanel = null;
let activeTab = 'search';
let selectedFeature = null;
let currentBasemap = 'osm';
let basemapLayer = null;

// Configuration des couches
const layersConfig = [
    { name: 'lyr_parcelle_4', title: 'Parcelles', color: '#2E7D32', type: 'polygon', desc: 'Parcelles cadastrales', icon: '📐' },
    { name: 'lyr_infrastructure_2', title: 'Infrastructures', color: '#D84315', type: 'polygon', desc: 'Équipements publics', icon: '🏥' },
    { name: 'lyr_route_6', title: 'Voirie', color: '#1565C0', type: 'line', desc: 'Réseau routier', icon: '🛣️' },
    { name: 'lyr_station_3', title: 'Stations', color: '#7B1FA2', type: 'point', desc: 'Transport public', icon: '🚏' },
    { name: 'lyr_planeau_5', title: 'Plan d\'eau', color: '#00ACC1', type: 'polygon', desc: 'Zones humides', icon: '💧' },
    { name: 'lyr_limitearr4_1', title: 'Limites', color: '#FF6F00', type: 'polygon', desc: 'Limites administratives', icon: '📍' }
];

// Configuration des fonds de carte
const basemaps = {
    osm: {
        name: 'OpenStreetMap',
        preview: 'https://tile.openstreetmap.org/0/0/0.png',
        layer: function() {
            return new ol.layer.Tile({
                source: new ol.source.OSM(),
                name: 'basemap'
            });
        }
    },
    osmHumanitarian: {
        name: 'Humanitaire',
        preview: 'https://a.tile.openstreetmap.fr/hot/0/0/0.png',
        layer: function() {
            return new ol.layer.Tile({
                source: new ol.source.OSM({
                    url: 'https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png'
                }),
                name: 'basemap'
            });
        }
    },
    osmCycle: {
        name: 'Cyclable',
        preview: 'https://a.tile.thunderforest.com/cycle/0/0/0.png',
        layer: function() {
            return new ol.layer.Tile({
                source: new ol.source.OSM({
                    url: 'https://a.tile.thunderforest.com/cycle/{z}/{x}/{y}.png'
                }),
                name: 'basemap'
            });
        }
    },
    none: {
        name: 'Aucun',
        preview: '',
        layer: function() {
            return null;
        }
    }
};

// Initialisation du géoportail
function initGeoportail() {
    addBasemap('osm');
    createPanel();
    createToolbar();
    setupFeatureSelection();
    console.log('Géoportail initialisé');
}

// Ajouter le fond de carte
function addBasemap(basemapKey) {
    // Supprimer l'ancien fond de carte
    if (basemapLayer) {
        map.removeLayer(basemapLayer);
    }
    
    // Ajouter le nouveau
    const basemap = basemaps[basemapKey];
    if (basemap && basemap.layer()) {
        basemapLayer = basemap.layer();
        map.getLayers().insertAt(0, basemapLayer);
    }
    
    currentBasemap = basemapKey;
}

// Création du panneau latéral
function createPanel() {
    const panel = document.createElement('div');
    panel.id = 'geoportail-panel';
    
    // Générer la liste des couches
    let layersHTML = '';
    layersConfig.forEach(layer => {
        const colorStyle = layer.type === 'line' 
            ? `class="layer-line" style="background:${layer.color};"` 
            : `class="layer-color" style="background:${layer.color};"`;
        
        layersHTML += `
            <div class="layer-item">
                <div class="layer-left">
                    <span ${colorStyle}></span>
                    <div class="layer-info">
                        <div class="layer-name">${layer.icon} ${layer.title}</div>
                        <div class="layer-desc">${layer.desc}</div>
                    </div>
                </div>
                <div class="layer-toggle active" data-layer="${layer.name}" onclick="toggleLayer(this)"></div>
            </div>
        `;
    });
    
    // Générer la grille des fonds de carte
    let basemapsHTML = '';
    Object.entries(basemaps).forEach(([key, bm]) => {
        const previewStyle = bm.preview ? `background-image: url('${bm.preview}')` : 'background: #f0f0f0';
        basemapsHTML += `
            <div class="basemap-item ${key === currentBasemap ? 'active' : ''}" 
                 data-basemap="${key}" 
                 onclick="changeBasemap('${key}')">
                <div class="basemap-preview" style="${previewStyle}"></div>
                <div class="basemap-name">${bm.name}</div>
            </div>
        `;
    });
    
    panel.innerHTML = `
        <div class="panel-header">
            <div>
                <h2>🗺️ Géoportail Communal</h2>
                <div class="subtitle">Arrondissement de Cotonou 4 • 6.41 km²</div>
            </div>
            <button class="toggle-btn" onclick="togglePanel()">◀</button>
        </div>
        
        <div class="panel-tabs">
            <button class="tab-btn active" onclick="showTab('search')">🔍 Recherche</button>
            <button class="tab-btn" onclick="showTab('layers')">📚 Couches</button>
            <button class="tab-btn" onclick="showTab('info')">📋 Infos</button>
        </div>
        
        <div id="tab-search" class="tab-content active">
            <div class="search-container">
                <input type="text" id="search-input" class="search-input" 
                       placeholder="N° parcelle ou propriétaire..."
                       onkeypress="if(event.key==='Enter')searchParcelles()">
                <button class="search-btn" onclick="searchParcelles()">🔍 Rechercher</button>
            </div>
            <div class="search-results" id="search-results">
                <div class="empty-message">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 0 0 1.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 0 0-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 0 0 5.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
                    <p>Entrez un numéro de parcelle<br>ou un nom de propriétaire</p>
                </div>
            </div>
        </div>
        
        <div id="tab-layers" class="tab-content">
            <div class="layers-section">
                <div class="section-title">📁 Couches de données</div>
                ${layersHTML}
            </div>
            
            <div class="basemap-section">
                <div class="section-title">🗺️ Fond de carte</div>
                <div class="basemap-grid">
                    ${basemapsHTML}
                </div>
            </div>
            
            <div class="legend-box">
                <div class="section-title">📋 Légende</div>
                <div class="legend-item">
                    <span class="legend-color" style="background:#2E7D32;"></span>
                    <span>Parcelles cadastrales</span>
                </div>
                <div class="legend-item">
                    <span class="legend-color" style="background:#D84315;"></span>
                    <span>Infrastructures publiques</span>
                </div>
                <div class="legend-item">
                    <span class="legend-line" style="background:#1565C0;"></span>
                    <span>Voirie (routes)</span>
                </div>
                <div class="legend-item">
                    <span class="legend-color" style="background:#00ACC1;"></span>
                    <span>Plans d'eau</span>
                </div>
            </div>
        </div>
        
        <div id="tab-info" class="tab-content">
            <div id="attr-content">
                <div class="empty-message">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/></svg>
                    <p>Cliquez sur un élément de la carte<br>pour afficher ses informations</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    geoportailPanel = panel;
}

// Création de la barre d'outils
function createToolbar() {
    const toolbar = document.createElement('div');
    toolbar.id = 'toolbar';
    toolbar.innerHTML = `
        <button class="toolbar-btn" onclick="printMap()">🖨️ Imprimer</button>
        <div class="export-group">
            <select class="export-select" id="export-format">
                <option value="geojson">GeoJSON</option>
                <option value="csv">CSV</option>
            </select>
            <button class="export-btn" onclick="exportAllData()">📥 Exporter</button>
        </div>
    `;
    
    document.body.appendChild(toolbar);
}

// Basculer le panneau
function togglePanel() {
    geoportailPanel.classList.toggle('collapsed');
    const btn = geoportailPanel.querySelector('.toggle-btn');
    btn.textContent = geoportailPanel.classList.contains('collapsed') ? '▶' : '◀';
}

// Afficher un onglet
function showTab(tabName) {
    // Désactiver tous les onglets
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Activer l'onglet sélectionné
    event.target.classList.add('active');
    document.getElementById('tab-' + tabName).classList.add('active');
    activeTab = tabName;
}

// Changer le fond de carte
function changeBasemap(basemapKey) {
    addBasemap(basemapKey);
    
    // Mettre à jour l'affichage
    document.querySelectorAll('.basemap-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.basemap === basemapKey) {
            item.classList.add('active');
        }
    });
    
    showToast('Fond de carte changé: ' + basemaps[basemapKey].name, 'success');
}

// Activer/désactiver une couche
function toggleLayer(element) {
    const layerName = element.dataset.layer;
    const layer = window[layerName];
    
    if (layer) {
        const isVisible = element.classList.toggle('active');
        layer.setVisible(isVisible);
    }
}

// Recherche de parcelles
function searchParcelles() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const resultsDiv = document.getElementById('search-results');
    
    if (!searchTerm.trim()) {
        resultsDiv.innerHTML = `
            <div class="empty-message">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 0 0 1.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 0 0-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 0 0 5.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
                <p>Entrez un terme de recherche</p>
            </div>
        `;
        return;
    }
    
    // Récupérer les features de la couche parcelle
    const parcelleLayer = window.lyr_parcelle_4;
    if (!parcelleLayer) {
        resultsDiv.innerHTML = '<p style="color:red;text-align:center;padding:20px;">Couche parcelle non trouvée</p>';
        return;
    }
    
    const features = parcelleLayer.getSource().getFeatures();
    const results = [];
    
    features.forEach(feature => {
        const parcelle = (feature.get('parcelle') || '').toString().toLowerCase();
        const proprio = (feature.get('proprio') || '').toString().toLowerCase();
        const id = (feature.get('id') || '').toString().toLowerCase();
        
        if (parcelle.includes(searchTerm) || proprio.includes(searchTerm) || id.includes(searchTerm)) {
            results.push({
                parcelle: feature.get('parcelle'),
                proprio: feature.get('proprio'),
                id: feature.get('id'),
                feature: feature
            });
        }
    });
    
    if (results.length === 0) {
        resultsDiv.innerHTML = `
            <div class="empty-message">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-2h2v2h-2zm0-4V7h2v6h-2z"/></svg>
                <p>Aucun résultat pour "${searchTerm}"</p>
            </div>
        `;
        return;
    }
    
    let html = `<p style="font-weight:600;margin-bottom:12px;color:#1976D2;">✅ ${results.length} résultat(s) trouvé(s)</p>`;
    results.forEach((r, i) => {
        html += `
            <div class="result-item" onclick="zoomToFeature(${i})" data-index="${i}">
                <div class="parcelle-num">📐 Parcelle n° ${r.parcelle || 'N/A'}</div>
                <div class="proprio">👤 Propriétaire: ${r.proprio || 'Non renseigné'}</div>
            </div>
        `;
    });
    
    resultsDiv.innerHTML = html;
    resultsDiv._results = results;
}

// Zoom sur une feature
function zoomToFeature(index) {
    const resultsDiv = document.getElementById('search-results');
    const result = resultsDiv._results[index];
    
    if (result && result.feature) {
        const geometry = result.feature.getGeometry();
        if (geometry) {
            map.getView().fit(geometry, {
                padding: [80, 80, 80, 80],
                duration: 800
            });
            
            // Afficher les infos
            showFeatureInfo(result.feature, 'parcelle_4', 'Parcelles');
            showToast('Zoom sur la parcelle n° ' + (result.parcelle || 'N/A'), 'success');
        }
    }
}

// Configuration de la sélection
function setupFeatureSelection() {
    map.on('click', function(evt) {
        const features = [];
        
        map.forEachFeatureAtPixel(evt.pixel, function(feature, layer) {
            features.push({ feature, layer });
        });
        
        if (features.length > 0) {
            const { feature, layer } = features[0];
            const layerName = layer.get('name') || 'inconnu';
            const layerTitle = layer.get('title') || layerName;
            showFeatureInfo(feature, layerName, layerTitle);
        }
    });
}

// Afficher les informations d'une feature
function showFeatureInfo(feature, layerName, layerTitle) {
    const props = feature.getProperties();
    delete props.geometry;
    
    let html = `
        <div class="attr-header">
            <h3>📍 ${layerTitle}</h3>
        </div>
    `;
    
    // Définir les labels selon la couche
    const labels = {
        'lyr_parcelle_4': { 'id': 'ID', 'parcelle': 'N° Parcelle', 'proprio': 'Propriétaire' },
        'lyr_infrastructure_2': { 'fid': 'ID', 'fclass': 'Type', 'name': 'Nom', 'code': 'Code' },
        'lyr_route_6': { 'NUM_ROUTE': 'N° Route', 'TYPE': 'Type', 'REVETEMENT': 'Revêtement', 'FRANCHISST': 'Franchissement' },
        'lyr_limitearr4_1': { 'ARROND_L': 'Arrondissement', 'km': 'Superficie (km²)' }
    };
    
    const layerLabels = labels[layerName] || {};
    
    for (const [key, value] of Object.entries(props)) {
        const label = layerLabels[key] || key;
        const displayValue = value !== null && value !== undefined ? value : 'Non renseigné';
        html += `
            <div class="attr-row">
                <span class="attr-key">${label}</span>
                <span class="attr-value">${displayValue}</span>
            </div>
        `;
    }
    
    html += `
        <div class="action-btns">
            <button class="btn btn-primary" onclick="exportFeature('geojson')">📄 GeoJSON</button>
            <button class="btn btn-success" onclick="exportFeature('csv')">📊 CSV</button>
        </div>
    `;
    
    document.getElementById('attr-content').innerHTML = html;
    selectedFeature = { feature, layerName, props };
    
    // Afficher l'onglet info
    showTab('info');
    document.querySelectorAll('.tab-btn')[2].classList.add('active');
}

// Export d'une feature
function exportFeature(format) {
    if (!selectedFeature) return;
    
    const { feature, layerName, props } = selectedFeature;
    const geometry = feature.getGeometry();
    
    if (format === 'geojson') {
        const geojson = {
            type: 'Feature',
            properties: props,
            geometry: new ol.format.GeoJSON().writeGeometryObject(geometry, {
                featureProjection: 'EPSG:3857',
                dataProjection: 'EPSG:4326'
            })
        };
        
        downloadFile(JSON.stringify(geojson, null, 2), `selection_${layerName}.geojson`, 'application/json');
        showToast('Export GeoJSON réussi!', 'success');
    } else {
        let csv = 'attribut,valeur\n';
        for (const [key, value] of Object.entries(props)) {
            csv += `"${key}","${value || ''}"\n`;
        }
        downloadFile(csv, `selection_${layerName}.csv`, 'text/csv');
        showToast('Export CSV réussi!', 'success');
    }
}

// Export de toutes les données
function exportAllData() {
    const format = document.getElementById('export-format').value;
    const parcelleLayer = window.lyr_parcelle_4;
    
    if (!parcelleLayer) {
        showToast('Couche parcelle non trouvée', 'error');
        return;
    }
    
    const features = parcelleLayer.getSource().getFeatures();
    
    if (format === 'geojson') {
        const geojson = new ol.format.GeoJSON().writeFeatures(features, {
            featureProjection: 'EPSG:3857',
            dataProjection: 'EPSG:4326'
        });
        downloadFile(geojson, 'parcelles_cotonou4.geojson', 'application/json');
        showToast(`${features.length} parcelles exportées en GeoJSON`, 'success');
    } else {
        let csv = 'id,parcelle,proprietaire\n';
        features.forEach(f => {
            const id = f.get('id') || '';
            const parcelle = f.get('parcelle') || '';
            const proprio = f.get('proprio') || '';
            csv += `"${id}","${parcelle}","${proprio}"\n`;
        });
        downloadFile(csv, 'parcelles_cotonou4.csv', 'text/csv');
        showToast(`${features.length} parcelles exportées en CSV`, 'success');
    }
}

// Téléchargement de fichier
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// Impression de la carte
function printMap() {
    map.once('rendercomplete', function() {
        const canvas = map.getViewport().querySelector('canvas');
        if (canvas) {
            const dataUrl = canvas.toDataURL('image/png');
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Géoportail Communal - Cotonou 4</title>
                    <style>
                        * { margin: 0; padding: 0; box-sizing: border-box; }
                        body { 
                            font-family: 'Segoe UI', Arial, sans-serif; 
                            padding: 30px;
                            background: #f5f5f5;
                        }
                        .container {
                            max-width: 1200px;
                            margin: 0 auto;
                            background: white;
                            padding: 30px;
                            border-radius: 12px;
                            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                        }
                        h1 { 
                            text-align: center; 
                            color: #1976D2; 
                            margin-bottom: 5px;
                        }
                        .subtitle { 
                            text-align: center; 
                            color: #666; 
                            margin-bottom: 25px;
                            font-size: 14px;
                        }
                        img { 
                            max-width: 100%; 
                            border: 2px solid #e0e0e0;
                            border-radius: 8px;
                        }
                        .footer { 
                            text-align: center; 
                            font-size: 12px; 
                            color: #999; 
                            margin-top: 25px;
                            padding-top: 15px;
                            border-top: 1px solid #eee;
                        }
                        .legend {
                            display: flex;
                            justify-content: center;
                            gap: 20px;
                            margin-top: 20px;
                            flex-wrap: wrap;
                        }
                        .legend-item {
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            font-size: 12px;
                        }
                        .legend-color {
                            width: 16px;
                            height: 16px;
                            border-radius: 4px;
                        }
                        @media print {
                            body { background: white; }
                            .container { box-shadow: none; }
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>🗺️ Géoportail Communal</h1>
                        <p class="subtitle">Arrondissement de Cotonou 4 • Superficie: 6.41 km²</p>
                        <div style="text-align:center;">
                            <img src="${dataUrl}" />
                        </div>
                        <div class="legend">
                            <div class="legend-item"><span class="legend-color" style="background:#2E7D32;"></span> Parcelles</div>
                            <div class="legend-item"><span class="legend-color" style="background:#D84315;"></span> Infrastructures</div>
                            <div class="legend-item"><span class="legend-color" style="background:#1565C0;"></span> Voirie</div>
                            <div class="legend-item"><span class="legend-color" style="background:#00ACC1;"></span> Plans d'eau</div>
                        </div>
                        <p class="footer">
                            Document généré le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}<br>
                            Géoportail Communal - Mairie de Cotonou
                        </p>
                    </div>
                </body>
                </html>
            `);
            printWindow.document.close();
            setTimeout(() => printWindow.print(), 500);
        }
    });
    map.renderSync();
    showToast('Préparation de l\'impression...', 'success');
}

// Afficher une notification
function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}

// Initialiser au chargement
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initGeoportail, 800);
    });
} else {
    setTimeout(initGeoportail, 800);
}