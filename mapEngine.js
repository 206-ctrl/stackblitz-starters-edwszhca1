// Import the RoadRenderer module to handle infrastructure vector repaints
import { RoadRenderer } from './roadRenderer.js';
import { VelocityPhysics } from './velocityPhysics.js';

// Global Engine Registries
window.MapEngineRegistry = { 
    boundaryLayerGroup: null, 
    theaterPolygonLayers: {},
    cityNodeLayerGroup: null,
    activeTaskForces: {} // State manager tracking spawned task forces on the canvas
};

// Anchor data used to center viewports when focused on specific operational areas
export const StrategicViewportAnchors = {
    "Alabama": { center: [32.8066, -86.7911], zoom: 6 },
    "Maine": { center: [45.2538, -69.4455], zoom: 6 },
    "Texas": { center: [31.9686, -99.9018], zoom: 5 },
    "California": { center: [36.7783, -119.4179], zoom: 5 },
    "Florida": { center: [27.6648, -81.5158], zoom: 6 }
};

// State Capital Registry for Permanent Map HUD Text Overlay
const StateCapitalsRegistry = {
    "alabama": "montgomery", "alaska": "juneau", "arizona": "phoenix", "arkansas": "little rock",
    "california": "sacramento", "colorado": "denver", "connecticut": "hartford", "delaware": "dover",
    "florida": "tallahassee", "georgia": "atlanta", "hawaii": "honolulu", "idaho": "boise",
    "illinois": "springfield", "indiana": "indianapolis", "iowa": "des moines", "kansas": "topeka",
    "kentucky": "frankfort", "louisiana": "baton rouge", "maine": "augusta", "maryland": "annapolis",
    "massachusetts": "boston", "michigan": "lansing", "minnesota": "st. paul", "mississippi": "jackson",
    "missouri": "jefferson city", "montana": "helena", "nebraska": "lincoln", "nevada": "carson city",
    "new hampshire": "concord", "new jersey": "trenton", "new mexico": "santa fe", "new york": "albany",
    "north carolina": "raleigh", "north dakota": "bismarck", "ohio": "columbus", "oklahoma": "oklahoma city",
    "oregon": "salem", "pennsylvania": "harrisburg", "rhode island": "providence", "south carolina": "columbia",
    "south dakota": "pierre", "tennessee": "nashville", "texas": "austin", "utah": "salt lake city",
    "vermont": "montpelier", "virginia": "richmond", "washington": "olympia", "west virginia": "charleston",
    "wisconsin": "madison", "wyoming": "cheyenne", "puerto rico": "san juan"
};

// Core Diplomacy, Movement, and Game Loop States
window.DiplomacyState = {
    gameStarted: false,
    playerHomeState: "",
    justifications: {} 
};

// Global Tracking Engine for Real-Time Path Plotting
window.MovementEngineState = {
    activePlottingTfId: null,
    previewLineLayer: null,
    originalCoords: null
};

/**
 * Injecting UI styles for left-sidebar layout and action interfaces
 */
function injectTacticalAnimationStyles() {
    if (document.getElementById("tactical-pulse-styles")) return;
    
    const styleNode = document.createElement("style");
    styleNode.id = "tactical-pulse-styles";
    styleNode.innerHTML = `
        #app-container, .app-layout, main, body > div[style*="flex"] {
            flex-direction: row-reverse !important; 
        }
        .tf-slider-inverted {
            width: 100%;
            accent-color: #ffaa00;
            margin: 12px 0;
            cursor: pointer;
        }
        .action-btn-sidebar {
            width: 100%;
            background: #ffaa00;
            color: #020617;
            border: none;
            padding: 12px;
            font-weight: bold;
            cursor: pointer;
            border-radius: 4px;
            margin-top: auto;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .action-btn-sidebar:disabled {
            background: #334155 !important;
            color: #64748b !important;
            cursor: not-allowed;
        }
        .dip-btn {
            flex: 1;
            padding: 10px;
            font-size: 11px;
            font-weight: bold;
            border-radius: 4px;
            cursor: pointer;
            text-transform: uppercase;
            border: 1px solid #334155;
        }
        /* Visual cues for interactive tokens */
        .movable-tf-token {
            cursor: grab !important;
            transition: transform 0.2s;
        }
        .movable-tf-token:active {
            cursor: grabbing !important;
        }
    `;
    document.head.appendChild(styleNode);
}

/**
 * Clean canvas initializer
 */
export function initGlobalMapCanvas() {
    window.map = L.map('map', { zoomControl: true, maxZoom: 10, minZoom: 3 });
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(window.map);

    window.MapEngineRegistry.boundaryLayerGroup = L.layerGroup().addTo(window.map);
    window.MapEngineRegistry.cityNodeLayerGroup = L.layerGroup().addTo(window.map);
    window.MapEngineRegistry.capitalLayerGroup = L.layerGroup().addTo(window.map);
    
    injectTacticalAnimationStyles();
    setupDropdownFallbackMonitor();
    setupGlobalMapMovementListeners();
}

/**
 * Global Interceptors to track mouse movements across the world canvas geometry
 */
function setupGlobalMapMovementListeners() {
    // Dynamic Mousemove Vector: Draws the line trailing the player's pointer coords
    window.map.on('mousemove', (e) => {
        const state = window.MovementEngineState;
        if (!state.activePlottingTfId || !state.originalCoords) return;

        const currentMouseCoords = [e.latlng.lat, e.latlng.lng];

        if (state.previewLineLayer) {
            window.map.removeLayer(state.previewLineLayer);
        }

        // Generate dynamic multi-segment dash lines mapping vector routes
        state.previewLineLayer = L.polyline([state.originalCoords, currentMouseCoords], {
            color: '#ffaa00',
            weight: 3,
            dashArray: '8, 8',
            opacity: 0.85
        }).addTo(window.map);
    });

    // Destination Drop Action: Clicking executes deployment order vectors
    window.map.on('click', (e) => {
        const state = window.MovementEngineState;
        if (!state.activePlottingTfId) return;

        const tfId = state.activePlottingTfId;
        const targetCoords = [e.latlng.lat, e.latlng.lng];
        const tfMarker = window.MapEngineRegistry.activeTaskForces[tfId];

        // Clean up tracing lines
        if (state.previewLineLayer) {
            window.map.removeLayer(state.previewLineLayer);
            state.previewLineLayer = null;
        }

        if (tfMarker) {
            console.log(`🚀 Dispatching Task Force Elements [${tfId}] to Target Vector:`, targetCoords);
            animateTaskForceToDestination(tfId, tfMarker, tfMarker.getLatLng(), targetCoords);
        }

        // Reset state locks cleanly
        state.activePlottingTfId = null;
        state.originalCoords = null;
    });
}

/**
 * Interpolation Loop Engine: Increments position intervals to step the marker smoothly forward
 * Uses road proximity detection to apply 5x speed boost when traveling on roads
 */
function animateTaskForceToDestination(tfId, marker, startCoords, endCoords) {
    const startLat = startCoords.lat;
    const startLng = startCoords.lng;
    const endLat = endCoords[0];
    const endLng = endCoords[1];

    let progress = 0;
    const baseSteps = 60; // Base number of steps for off-road travel
    let currentMarker = marker;

    // Plot target vector track indicator
    const deploymentTrack = L.polyline([[startLat, startLng], endCoords], {
        color: '#00ff99',
        weight: 2,
        opacity: 0.4
    }).addTo(window.map);

    // Track the current position for road proximity checks
    let currentPosition = { lat: startLat, lng: startLng };
    let wasOnRoad = false;

    const animationTicker = setInterval(() => {
        // Calculate current position along the path
        const currentLat = startLat + (endLat - startLat) * progress;
        const currentLng = startLng + (endLng - startLng) * progress;

        // Check if current position is near a road
        const activeRoads = window.GameState?.activeRoads || [];
        const isOnRoad = VelocityPhysics.isCoordinateNearRoad(currentLat, currentLng, activeRoads);

        // Determine speed multiplier based on road proximity
        const speedMultiplier = isOnRoad ? 5.0 : 1.0;
        const stepSize = (1 / baseSteps) * speedMultiplier;

        // Log road status changes
        if (isOnRoad && !wasOnRoad) {
            console.log(`🛣️ Task Force [${tfId}] ENTERED ROAD NETWORK. Speed boost: 5x`);
            // Visual feedback: change track color
            deploymentTrack.setStyle({ color: '#38bdf8', weight: 3 });
        } else if (!isOnRoad && wasOnRoad) {
            console.log(`🚶 Task Force [${tfId}] LEFT ROAD NETWORK. Speed: 1x`);
            deploymentTrack.setStyle({ color: '#00ff99', weight: 2 });
        }
        wasOnRoad = isOnRoad;

        progress += stepSize;

        if (progress >= 1) {
            clearInterval(animationTicker);
            marker.setLatLng([endLat, endLng]);
            window.map.removeLayer(deploymentTrack);
            console.log(`🎯 Transit Vector Cleared. Task Force [${tfId}] re-anchored successfully.`);
        } else {
            marker.setLatLng([currentLat, currentLng]);
        }
    }, 30); // 30ms resolution updates frames cleanly
}

/**
 * Fallback State Sync Engine
 */
function setupDropdownFallbackMonitor() {
    const syncInterval = setInterval(() => {
        const dropdown = document.getElementById("state-select");
        if (dropdown) {
            clearInterval(syncInterval);
            const lockSelectedState = () => {
                if (dropdown.value && dropdown.value !== "") {
                    window.DiplomacyState.gameStarted = true;
                    window.DiplomacyState.playerHomeState = dropdown.value;
                }
            };
            lockSelectedState();
            dropdown.addEventListener("change", lockSelectedState);
        }
    }, 500);
}

/**
 * Draws state geometry lines
 */
export function renderTheaterBoundaries() {
    const geojsonData = window.coordinates;
    const targetState = window.GameState.currentTheaterState;

    if (!geojsonData) return;

    // Strategic overview: center on continental US
    // Isolated: fitBounds runs after layer is added below (works for all 50 states)
    if (window.GameState.currentViewMode === "strategic") {
        window.map.setView([39.8283, -98.5795], 4);
    }

    window.MapEngineRegistry.boundaryLayerGroup.clearLayers();
    if (window.MapEngineRegistry.capitalLayerGroup) window.MapEngineRegistry.capitalLayerGroup.clearLayers();

    const geoLayer = L.geoJSON(geojsonData, {
        smoothFactor: 1.5,
        style: function(feature) {
            const name = feature.properties.NAME || feature.properties.name || "";
            const nameLower = name.toLowerCase();
            const isObserved = (nameLower === targetState.toLowerCase());
            const inIsolated = window.GameState.currentViewMode === "isolated";

            if (inIsolated && !isObserved) {
                return { color: "transparent", weight: 0, fillColor: "transparent", fillOpacity: 0 };
            }

            const started   = window.DiplomacyState?.gameStarted;
            const playerLow = window.DiplomacyState?.playerHomeState?.toLowerCase() || "";
            const ctrl      = window.GameState.stateControl?.[nameLower]?.controller || nameLower;
            const isPlayer  = ctrl === playerLow;
            const occupied  = ctrl !== nameLower;

            if (!started) {
                const stroke = isObserved ? "#00ff99" : "rgba(71,85,105,0.4)";
                return { color: stroke, weight: isObserved ? 3 : 1, fillColor: "#1e293b", fillOpacity: isObserved ? 0.3 : 0.1 };
            }

            // Political color map (post game-start)
            const baseColor  = window.getStateColor ? window.getStateColor(ctrl) : "#1e40af";
            const fillColor  = isPlayer ? "#00ff99" : baseColor;
            const fillOpacity = isObserved ? 0.70 : (occupied ? 0.58 : 0.40);
            const stroke     = isObserved ? "#ffffff" : (occupied ? "#ef4444" : "rgba(15,23,42,0.6)");
            const sWeight    = isObserved ? 2.5 : (occupied ? 1.5 : 0.6);
            return { color: stroke, weight: sWeight, fillColor, fillOpacity };
        },
        onEachFeature: function(feature, layer) {
            const name = feature.properties.NAME || feature.properties.name || "Unknown";
            layer.bindTooltip(name.toUpperCase(), { sticky: true, className: 'state-tactical-label' });
            
            layer.on('click', function(e) {
                if (window.MovementEngineState.activePlottingTfId) return;
                L.DomEvent.stopPropagation(e);

                window.GameState.currentTheaterState = name;
                const dropdown = document.getElementById("state-select");
                if (dropdown) dropdown.value = name;

                // Clicking a state in US Overview zooms straight into it
                if (window.GameState.currentViewMode === "strategic") {
                    window.GameState.currentViewMode = "isolated";
                    const stratBtn = document.getElementById("strategic-view-btn");
                    const isoBtn  = document.getElementById("isolated-view-btn");
                    if (stratBtn) { stratBtn.classList.remove("active-view-mode"); }
                    if (isoBtn)  { isoBtn.classList.add("active-view-mode"); }
                }

                renderTheaterBoundaries();
            });
        }
    });

    window.MapEngineRegistry.boundaryLayerGroup.addLayer(geoLayer);

    // Auto-zoom to the clicked state's actual bounds (works for all 50 states)
    if (window.GameState.currentViewMode === "isolated" && targetState) {
        const layers = geoLayer.getLayers();
        const match = layers.find(l => {
            const n = l.feature?.properties?.NAME || l.feature?.properties?.name || "";
            return n.toLowerCase() === targetState.toLowerCase();
        });
        if (match) window.map.fitBounds(match.getBounds(), { padding: [40, 40] });
    }

    renderTacticalCityNodes(targetState);
    if (window.GameState.currentViewMode === "strategic") renderAllStateCapitals();
}

/**
 * Paints a state with the controller's color and logs the change.
 * Called by battle resolution after a successful invasion.
 */
window.paintStateTerritory = function(stateName, controllerName, result) {
    const key = stateName.toLowerCase();
    if (!window.GameState.stateControl[key]) {
        window.GameState.stateControl[key] = { originalOwner: key };
    }
    window.GameState.stateControl[key].controller = controllerName.toLowerCase();

    // Log the event
    const ts = new Date();
    const timeStr = ts.getHours() + ":" + String(ts.getMinutes()).padStart(2,"0");
    const entry = {
        time: timeStr,
        type: result,
        attacker: controllerName,
        defender: stateName
    };
    window.GameState.battleLog = window.GameState.battleLog || [];
    window.GameState.battleLog.unshift(entry);
    if (window.GameState.battleLog.length > 20) window.GameState.battleLog.pop();

    // Re-render boundaries and diplomacy panel
    renderTheaterBoundaries();
    if (typeof renderDiplomacyIntelPanel === "function") renderDiplomacyIntelPanel();
    if (typeof window.renderBattleLog === "function") window.renderBattleLog();
};

/**
 * Populates standard data node circles onto the sub-layer array
 */
/**
 * Renders all 50 state capital cities as labeled dots in strategic (US Overview) mode
 */
function renderAllStateCapitals() {
    const layerGroup = window.MapEngineRegistry.capitalLayerGroup;
    if (!layerGroup) return;
    layerGroup.clearLayers();

    const cityLibrary = window.realCitiesLibrary;
    if (!cityLibrary) return;

    Object.entries(StateCapitalsRegistry).forEach(([stateLower, capitalNameLower]) => {
        const stateKey = Object.keys(cityLibrary).find(k => k.toLowerCase() === stateLower);
        if (!stateKey) return;

        const capitalCity = cityLibrary[stateKey].find(c => c.name.toLowerCase() === capitalNameLower);
        if (!capitalCity) return;

        const lat = parseFloat(capitalCity.lat);
        const lng = parseFloat(capitalCity.lng);
        if (isNaN(lat) || isNaN(lng)) return;

        const marker = L.circleMarker([lat, lng], {
            radius: 4,
            color: '#ff3b3b',
            weight: 1.5,
            fillColor: '#ff3b3b',
            fillOpacity: 0.85,
            interactive: false
        });

        marker.bindTooltip(capitalCity.name, {
            permanent: true,
            direction: 'top',
            offset: [0, -8],
            className: 'state-tactical-label'
        });

        layerGroup.addLayer(marker);
    });
}

export function renderTacticalCityNodes(targetStateName) {
    window.MapEngineRegistry.cityNodeLayerGroup.clearLayers();
    
    if (window.GameState.currentViewMode !== "isolated") return; 

    const cityLibrary = window.realCitiesLibrary;
    if (!cityLibrary) return;

    const targetLower = targetStateName.toLowerCase().trim();
    const targetCapital = StateCapitalsRegistry[targetLower] || "";

    const actualKey = Object.keys(cityLibrary).find(
        key => key.toLowerCase().trim() === targetLower
    );

    const regionalNodes = actualKey ? cityLibrary[actualKey] : [];

    regionalNodes.forEach(node => {
        const rawLat = node.lat || node.latitude;
        const rawLng = node.lng || node.longitude;
        const coords = [parseFloat(rawLat), parseFloat(rawLng)];
        
        if (isNaN(coords[0]) || isNaN(coords[1])) return;

        const rawName = node.name || node.city || "UNKNOWN NODE";
        const rawPop = node.population || node.pop || 125000;

        node.city = rawName;
        node.population = rawPop;

        const isCapital = rawName.toLowerCase().trim() === targetCapital;

        const markerNode = L.circleMarker(coords, {
            radius: isCapital ? 9 : 6.5,
            color: isCapital ? '#ff3b3b' : '#00ff99', 
            weight: 2,
            fillColor: isCapital ? '#ff3b3b' : '#00ff99', 
            fillOpacity: isCapital ? 0.95 : 0.6,
            interactive: true
        });

        markerNode.bindTooltip(`${String(rawName).toUpperCase()}${isCapital ? ' [CAPITAL]' : ''}`, {
            direction: 'top', offset: [0, -6], className: 'state-tactical-label',
            permanent: isCapital, sticky: !isCapital     
        });

        markerNode.on('click', (e) => {
            if (window.MovementEngineState.activePlottingTfId) return;
            L.DomEvent.stopPropagation(e);

            // Road building: click-to-connect two city nodes
            if (window.GameState.isDrawingFieldActive) {
                const clickedCoords = [coords[0], coords[1]];
                if (!window.GameState.roadBuildStartNode) {
                    // First click — select start node
                    window.GameState.roadBuildStartNode = { coords: clickedCoords, name: rawName };
                    markerNode.setStyle({ color: '#ffaa00', fillColor: '#ffaa00', weight: 3 });
                    console.log(`🔴 Road start: ${rawName}`);
                } else {
                    // Second click — create road and reset
                    const start = window.GameState.roadBuildStartNode;
                    if (start.name !== rawName) {
                        window.GameState.activeRoads.push([start.coords, clickedCoords]);
                        console.log(`🛣️ Road built: ${start.name} → ${rawName}`);
                    }
                    window.GameState.roadBuildStartNode = null;
                    // Re-render nodes to clear the highlight
                    renderTacticalCityNodes(targetStateName);
                }
                return;
            }

            updateSidebarGarrisonReadout(node, targetStateName, isCapital);
        });

        window.MapEngineRegistry.cityNodeLayerGroup.addLayer(markerNode);
    });
}

/**
 * Active Task Force map point tracking marker
 */
function spawnTaskForceUnit(cityName, coords, personnelCount, stateName) {
    const tfId = `tf-${cityName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`; // Added timestamp keying for split variations

    const _abbr  = (typeof window.getStateAbbr  === 'function') ? window.getStateAbbr(stateName || '')  : (stateName || 'TF').slice(0,2).toUpperCase();
    const _color = (typeof window.getStateColor === 'function') ? window.getStateColor(stateName || '') : '#ffaa00';
    const _html  = (typeof window.buildFlagMarkerHtml === 'function') ? window.buildFlagMarkerHtml(_abbr, _color, false) : `<div style="width:34px;height:34px;background:#ffaa00;color:#000;font-weight:bold;display:flex;align-items:center;justify-content:center;font-size:9px;">${_abbr}</div>`;

    const taskForceIcon = L.divIcon({
        className: 'custom-tf-marker-node movable-tf-token',
        html: _html,
        iconSize: [38, 42],
        iconAnchor: [8, 42]
    });

    const tfMarker = L.marker(coords, { icon: taskForceIcon }).addTo(window.map);
    window.MapEngineRegistry.activeTaskForces[tfId] = tfMarker;

    // Click behavior handles selection context cleanly
    tfMarker.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        
        const currentTheater = window.GameState.currentTheaterState;
        const isObserverMode = window.DiplomacyState.gameStarted && (currentTheater.toLowerCase() !== window.DiplomacyState.playerHomeState.toLowerCase());

        // Permit movement plotting if the unit belongs to the player
        if (!isObserverMode && window.DiplomacyState.gameStarted) {
            window.MovementEngineState.activePlottingTfId = tfId;
            window.MovementEngineState.originalCoords = tfMarker.getLatLng();
            console.log(`📍 Path-plotting pipeline opened for Unit [${tfId}]. Left-click target coordinates on map canvas.`);
        }

        updateSidebarWithTaskForceControls(cityName, coords, personnelCount, tfId);
    });

    updateSidebarWithTaskForceControls(cityName, coords, personnelCount, tfId);
}

/**
 * Splits and monitors localized Regimental task forces inside the left console window
 */
function updateSidebarWithTaskForceControls(cityName, coords, totalPersonnel, tfId) {
    const dataStreamPanel = document.getElementById("hud-data-stream");
    if (!dataStreamPanel) return;

    const currentTheater = window.GameState.currentTheaterState;
    const isObserverMode = window.DiplomacyState.gameStarted && (currentTheater.toLowerCase() !== window.DiplomacyState.playerHomeState.toLowerCase());

    const totalTanks = Math.floor(totalPersonnel / 100);
    const totalArtillery = Math.floor(totalPersonnel / 250);
    let defaultLeavingForce = Math.floor(totalPersonnel / 2);

    const renderSplitDOM = (leavingAmount) => {
        const originalForceRemaining = totalPersonnel - leavingAmount;
        const isValidDeployment = originalForceRemaining >= 50 && leavingAmount >= 50 && !isObserverMode;

        const remainingTanks = Math.floor(originalForceRemaining / 100);
        const leavingTanks = Math.floor(leavingAmount / 100);
        const remainingArtillery = Math.floor(originalForceRemaining / 250);
        const leavingArtillery = Math.floor(leavingAmount / 250);

        dataStreamPanel.innerHTML = `
            <div style="background: rgba(2,6,23,0.5); border: 1px solid #ffaa00; padding: 20px; border-radius: 4px; height: 100%; display: flex; flex-direction: column; gap: 15px; font-family: monospace;">
                <div>
                    <h3 style="color: #ffaa00; font-size: 1.2em; text-transform: uppercase; margin-bottom: 4px;">Unit: ${cityName.toUpperCase()}</h3>
                    <span style="color: #64748b; font-size: 0.8em; font-weight: bold;">${isObserverMode ? 'Viewing only (not your state)' : 'Your Unit'}</span>
                </div>
                
                <hr style="border:0; border-top: 1px dashed #ffaa00; opacity: 0.5;">

                <div style="background: rgba(255,170,0,0.05); border: 1px dashed #ffaa00; padding: 10px; border-radius: 4px; font-size: 0.8em; color: #ffaa00;">
                    🗺️ <strong>How to move:</strong><br>Click this unit on the map, then click anywhere on the map to move it there.
                </div>

                <div>
                    <p style="color: #94a3b8; font-size: 0.85em; margin-bottom: 4px;"><strong>Soldiers:</strong> ${totalPersonnel.toLocaleString()}</p>
                    <p style="color: #94a3b8; font-size: 0.85em; margin-bottom: 4px;"><strong>Tanks:</strong> ${totalTanks.toLocaleString()}</p>
                    <p style="color: #94a3b8; font-size: 0.85em; margin-bottom: 4px;"><strong>Artillery:</strong> ${totalArtillery.toLocaleString()}</p>
                </div>

                ${isObserverMode ? `<div style="color: #ef4444; font-size: 0.85em; font-weight: bold; margin-top: 20px; text-align: center; border: 1px solid #ef4444; padding: 10px; background: rgba(239,68,68,0.05);">⚠️ Observer mode — you cannot control units in another state.</div>` : `
                <div style="background: #0f172a; border: 1px solid #334155; padding: 15px; border-radius: 4px; margin-top: auto;">
                    <p style="color: #ffaa00; font-size: 0.85em; font-weight: bold; margin-bottom: 12px; letter-spacing: 1px;">⚙️ Split This Unit</p>
                    
                    <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 5px;">
                        <span style="text-align: left; width: 48%;">
                            <strong style="color: #00ff99;">Stays Here</strong><br>
                            Soldiers: ${originalForceRemaining.toLocaleString()}<br>
                            Tanks: ${remainingTanks}<br>
                            Artillery: ${remainingArtillery}
                        </span>
                        <span style="text-align: right; width: 48%;">
                            <strong style="color: #ffaa00;">Splits Off</strong><br>
                            Soldiers: ${leavingAmount.toLocaleString()}<br>
                            Tanks: ${leavingTanks}<br>
                            Artillery: ${leavingArtillery}
                        </span>
                    </div>

                    <input type="range" class="tf-slider-inverted" min="0" max="${totalPersonnel}" value="${leavingAmount}" id="sidebar-tf-splitter-range">
                    
                    <button class="action-btn-sidebar" id="sidebar-tf-confirm-btn" ${isValidDeployment ? '' : 'disabled'}>
                        ${isValidDeployment ? 'Confirm Split' : 'Need at least 50 in each group'}
                    </button>
                </div>
                `}
            </div>
        `;

        if (isObserverMode) return;

        const sliderNode = document.getElementById("sidebar-tf-splitter-range");
        if (sliderNode) {
            sliderNode.addEventListener("input", (e) => {
                renderSplitDOM(parseInt(e.target.value));
            });
        }

        const confirmBtn = document.getElementById("sidebar-tf-confirm-btn");
        if (confirmBtn) {
            confirmBtn.addEventListener("click", () => {
                const finalLeavingVal = parseInt(document.getElementById("sidebar-tf-splitter-range").value);
                const remainingParentVal = totalPersonnel - finalLeavingVal;

                alert(`Unit split! A new group of ${finalLeavingVal.toLocaleString()} soldiers split off. The original group keeps ${remainingParentVal.toLocaleString()}  soldiers.`);

                // Delete original asset layer key before dropping re-anchored sub-assets
                if (window.MapEngineRegistry.activeTaskForces[tfId]) {
                    window.map.removeLayer(window.MapEngineRegistry.activeTaskForces[tfId]);
                    delete window.MapEngineRegistry.activeTaskForces[tfId];
                }

                const markerMarker = window.MapEngineRegistry.activeTaskForces[tfId];
                const activeMarkerCoords = markerMarker ? [markerMarker.getLatLng().lat, markerMarker.getLatLng().lng] : coords;

                spawnTaskForceUnit(cityName, [activeMarkerCoords[0] + 0.03, activeMarkerCoords[1] + 0.03], finalLeavingVal, window.GameState.currentTheaterState);
                spawnTaskForceUnit(cityName, activeMarkerCoords, remainingParentVal, window.GameState.currentTheaterState);
            });
        }
    };

    renderSplitDOM(defaultLeavingForce);
}

/**
 * Standard garrison profile panel containing target diplomatic matrices
 */
function updateSidebarGarrisonReadout(cityData, targetStateName, isCapital) {
    const dataStreamPanel = document.getElementById("hud-data-stream");
    if (!dataStreamPanel) return;

    const isObserverMode = window.DiplomacyState.gameStarted && (targetStateName.toLowerCase() !== window.DiplomacyState.playerHomeState.toLowerCase());

    const cityName = String(cityData.city).toUpperCase();
    const population = parseInt(cityData.population) || 125000;
    
    const strategicImportance = cityData.strat_importance ? `${cityData.strat_importance}% THREAT INDEX` : "STANDARD SECTOR";
    const industrialOutput = cityData.ind_output ? `${cityData.ind_output} INDEX` : "45.0 GW/h";

    const soldiersCount = Math.floor(population * 0.01);
    const tanksCount = Math.floor(population / 100000);

    const latCoord = parseFloat(cityData.lat || cityData.latitude || 0);
    const lngCoord = parseFloat(cityData.lng || cityData.longitude || 0);

    let coreHTML = `
        <div style="background: rgba(2,6,23,0.5); border: 1px solid #1e293b; padding: 20px; border-radius: 4px; height: 100%; display: flex; flex-direction: column; gap: 15px; font-family: monospace;">
            <div>
                <h3 style="color: ${isCapital ? '#ff3b3b' : '#00ff99'}; font-size: 1.2em; text-transform: uppercase; margin-bottom: 4px;">${cityName}</h3>
                <span style="color: #64748b; font-size: 0.8em; font-weight: bold;">${isObserverMode ? 'Viewing (not your state)' : 'Your city'}</span>
            </div>
            
            <hr style="border:0; border-top: 1px dashed #1e293b;">

            <div>
                <p style="color: #64748b; font-size: 0.8em; font-weight: bold; margin-bottom: 2px;">Population:</p>
                <p style="font-size: 1.1em; color: #f8fafc; font-weight: bold;">${population.toLocaleString()}</p>
            </div>

            <div>
                <p style="color: #64748b; font-size: 0.8em; font-weight: bold; margin-bottom: 2px;">Strategic Value:</p>
                <p style="font-size: 1.0em; color: #ffaa00; font-weight: bold; text-transform: uppercase;">${strategicImportance}</p>
            </div>

            <div>
                <p style="color: #64748b; font-size: 0.8em; font-weight: bold; margin-bottom: 2px;">Industry Output:</p>
                <p style="font-size: 1.0em; color: #00e5ff; font-weight: bold; text-transform: uppercase;">${industrialOutput}</p>
            </div>
    `;

    if (!isObserverMode) {
        coreHTML += `
            <div style="background: #0f172a; border: 1px solid #334155; padding: 15px; border-radius: 4px; margin-top: auto;">
                <p style="color: #00ff99; font-size: 0.85em; font-weight: bold; margin-bottom: 10px; letter-spacing: 1px;">⚙️ Stationed Forces</p>
                <p style="color: #94a3b8; font-size: 0.85em; margin-bottom: 6px;"><strong>Soldiers:</strong> ${soldiersCount.toLocaleString()}</p>
                <p style="color: #94a3b8; font-size: 0.85em; margin-bottom: 12px;"><strong>Tanks:</strong> ${tanksCount}</p>
                
                <button class="action-btn-sidebar" id="mobilize-garrison-btn">
                    Deploy as Unit
                </button>
            </div>
        `;
    } else if (isCapital && window.DiplomacyState.gameStarted) {
        const stateKey = targetStateName.toLowerCase();
        const activeJustify = window.DiplomacyState.justifications[stateKey];
        
        let justifyBtnLabel = "Prepare for War";
        let justifyDisabled = "";

        if (activeJustify) {
            if (activeJustify.daysLeft > 0) {
                justifyBtnLabel = `JUSTIFYING (${activeJustify.daysLeft} DAYS LEFT)`;
                justifyDisabled = "disabled";
            } else {
                justifyBtnLabel = "DECLARE WAR";
            }
        }

        coreHTML += `
            <div style="background: #0b0f19; border: 1px solid #ef4444; padding: 15px; border-radius: 4px; margin-top: auto;">
                <p style="color: #ef4444; font-size: 0.85em; font-weight: bold; margin-bottom: 4px; letter-spacing: 1px; text-transform: uppercase;">💼 Diplomacy</p>
                <p style="color: #64748b; font-size: 0.75em; margin-bottom: 12px; font-weight: bold;">Target state: ${targetStateName.toUpperCase()}</p>
                
                <div style="display: flex; gap: 10px;">
                    <button class="dip-btn" id="dip-alliance-btn" style="background: #1e293b; color: #38bdf8;">Propose Alliance</button>
                    <button class="dip-btn" id="dip-war-btn" style="background: #991b1b; color: #fca5a5;" ${justifyDisabled}>${justifyBtnLabel}</button>
                </div>
            </div>
        `;
    } else {
        coreHTML += `
            <div style="color: #64748b; font-size: 0.85em; font-weight: bold; margin-top: auto; text-align: center; border: 1px dashed #334155; padding: 15px;">
                Select a capital city to see diplomacy options.
            </div>
        `;
    }

    coreHTML += `</div>`;
    dataStreamPanel.innerHTML = coreHTML;

    if (!isObserverMode) {
        const deployBtn = document.getElementById("mobilize-garrison-btn");
        if (deployBtn) {
            deployBtn.addEventListener("click", (e) => {
                e.preventDefault();
                if (soldiersCount < 50) {
                    alert(`Not enough soldiers: only (${soldiersCount}) in ${cityName} — need at least 50 to deploy.`);
                    return;
                }
                spawnTaskForceUnit(cityData.city, [latCoord, lngCoord], soldiersCount, targetStateName);
            });
        }
    }

    if (isObserverMode && isCapital && window.DiplomacyState.gameStarted) {
        const stateKey = targetStateName.toLowerCase();

        document.getElementById("dip-alliance-btn").addEventListener("click", () => {
            alert(`Alliance proposal sent to ${targetStateName}.`);
        });

        document.getElementById("dip-war-btn").addEventListener("click", () => {
            const currentStatus = window.DiplomacyState.justifications[stateKey];

            if (!currentStatus) {
                window.DiplomacyState.justifications[stateKey] = { daysLeft: 15, timerId: null };
                
                const countdownInterval = setInterval(() => {
                    if (window.DiplomacyState.justifications[stateKey].daysLeft > 0) {
                        window.DiplomacyState.justifications[stateKey].daysLeft--;
                        
                        const checkPanel = document.getElementById("dip-war-btn");
                        if (checkPanel && window.GameState.currentTheaterState.toLowerCase() === stateKey) {
                            updateSidebarGarrisonReadout(cityData, targetStateName, isCapital);
                        }
                    } else {
                        clearInterval(countdownInterval);
                        console.log(`⚔️ War justification completed against ${targetStateName}.`);
                        
                        const checkPanel = document.getElementById("dip-war-btn");
                        if (checkPanel && window.GameState.currentTheaterState.toLowerCase() === stateKey) {
                            updateSidebarGarrisonReadout(cityData, targetStateName, isCapital);
                        }
                    }
                }, 1000);

                window.DiplomacyState.justifications[stateKey].timerId = countdownInterval;
                updateSidebarGarrisonReadout(cityData, targetStateName, isCapital);
            } else if (currentStatus.daysLeft === 0) {
                alert(`🚨 War declared on ${targetStateName.toUpperCase()}!`);
            }
        });
    }
}