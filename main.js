/**
 * Grand Strategy Command Theater - main.js
 * Central Orchestrator, UI Controller, and UI Layout Resizing Engine
 */

// 1. Explicitly import raw dataset files to ensure they bundle first
import './coordinates.js';
import './cities.js';

// 2. Import the vector rendering functions and the Strategy AI Engine module
import { initGlobalMapCanvas, renderTheaterBoundaries } from './mapEngine.js';
import { StrategyAIEngine } from './strategyAI.js';
import { RoadRenderer } from './roadRenderer.js';
import { NetworkEngine } from './networkEngine.js';

// Global Game State memory module - Extended with Infrastructure, Clock, and Physics registries
window.GameState = { 
    currentViewMode: "strategic", 
    playerHomeState: "",
    currentTheaterState: "", 
    theaterOwnership: {},
    
    // Framework Metrics
    globalElapsedDays: 0,             // Integer tracking total elapsed game days
    activeRoads: [],                 // Master array storing arrays of coordinate pairs [[x1,y1], [x2,y2]...]
    tempDrawingPath: [],             // Free-form curve path tracking active mouse movements
    isDrawingFieldActive: false,     // Toggles mouse capture state transitions
    roadBuildStartNode: null,         // Tracks first node selected during road building
    
    // AI Diplomacy Configuration
    diplomaticRuleLock: true,        // Enforces passive weights and containment under Day 300
    stateControl: {},                // { "texas": { controller: "texas", originalOwner: "texas" } }
    battleLog: []                    // Rolling log of combat results
};

/**
 * Primary entry point. Triggered once the DOM finishes its paint cycle.
 */
function bootstrapGameEngine() {
    console.log("🚀 DOM elements resolved. Loading system datasets...");

    const geojsonData = window.coordinates;
    let sortedStates = [];

    // Parse the GeoJSON payload for a clean, alphabetized state list
    if (geojsonData && geojsonData.features) {
        sortedStates = geojsonData.features
            .map(f => f.properties ? (f.properties.NAME || f.properties.name) : null)
            .filter(Boolean).sort();
    }

    // 1. Pre-populate primary game HUD dropdown selection elements
    const dropdown = document.getElementById("state-select");
    if (dropdown && sortedStates.length > 0) {
        dropdown.innerHTML = "";
        sortedStates.forEach(state => {
            const opt = document.createElement("option");
            opt.value = state; 
            opt.textContent = state;
            dropdown.appendChild(opt);
        });
    }

    // 2. Deploy the Tactical Start Menu Overlay Screen
    deployBootMenuScreen(sortedStates);
}

/**
 * Generates an overlay menu panel layout directly over the canvas map space
 * @param {Array} stateList - Alphabetized list of states to populate the selection menu
 */
function deployBootMenuScreen(stateList) {
    const startMenu = document.createElement("div");
    startMenu.id = "tactical-boot-screen";
    
    // Core styling for the overlay screen wrapper
    startMenu.style.position = "absolute";
    startMenu.style.top = "0"; 
    startMenu.style.left = "0";
    startMenu.style.width = "100vw"; 
    startMenu.style.height = "100vh";
    startMenu.style.background = "#020617"; 
    startMenu.style.zIndex = "100000"; // Ensure it floats on top of all HUD pieces
    startMenu.style.display = "flex"; 
    startMenu.style.flexDirection = "column";
    startMenu.style.justifyContent = "center"; 
    startMenu.style.alignItems = "center";
    startMenu.style.fontFamily = "'Courier New', Courier, monospace";
    startMenu.style.transition = "opacity 0.5s ease-out";

    startMenu.innerHTML = `
        <div style="border: 1px solid #1e293b; border-top: 4px solid #00ff99; background: #0f172a; padding: 40px; border-radius: 4px; width: 450px; text-align: center; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.7);">
            <h1 style="color: #00ff99; font-size: 1.6em; letter-spacing: 2px; margin-bottom: 10px;">Strategy Map</h1>
            <p style="color: #64748b; font-size: 0.8em; margin-bottom: 30px;">Pick your home state to get started</p>
            
            <hr style="border: 0; border-top: 1px solid #1e293b; margin-bottom: 25px;">
            
            <div style="margin-bottom: 30px; text-align: left;">
                <label style="color: #94a3b8; font-size: 0.9em; font-weight: bold; display: block; margin-bottom: 8px;">Choose Your Home State:</label>
                <select id="boot-state-select" style="width: 100%; background: #1e293b; border: 1px solid #475569; color: #f8fafc; padding: 10px; font-weight: bold; border-radius: 4px; font-family: inherit;">
                </select>
            </div>
            
            <button id="launch-theater-btn" style="width: 100%; background: #00ff99; color: #020617; border: 1px solid #00ff99; padding: 12px; font-size: 1em; font-weight: bold; letter-spacing: 1px; border-radius: 4px; cursor: pointer; transition: all 0.2s;">
                Start Game
            </button>
        </div>
    `;

    document.body.appendChild(startMenu);

    // Populate the setup selection box
    const bootDropdown = document.getElementById("boot-state-select");
    if (bootDropdown) {
        stateList.forEach(state => {
            const opt = document.createElement("option");
            opt.value = state; 
            opt.textContent = state;
            bootDropdown.appendChild(opt);
        });
        // Establish default starting target baseline
        bootDropdown.value = stateList.includes("Texas") ? "Texas" : stateList[0];
    }

    const launchBtn = document.getElementById("launch-theater-btn");
    
    // Dynamic interactive button hover effects
    launchBtn.addEventListener("mouseenter", () => {
        launchBtn.style.background = "transparent";
        launchBtn.style.color = "#00ff99";
        launchBtn.style.boxShadow = "0 0 15px rgba(0, 255, 153, 0.4)";
    });
    launchBtn.addEventListener("mouseleave", () => {
        launchBtn.style.background = "#00ff99";
        launchBtn.style.color = "#020617";
        launchBtn.style.boxShadow = "none";
    });

    // Execute application launch
    launchBtn.addEventListener("click", () => {
        const selectedHome = bootDropdown.value;
        
        // Save selected fields into primary running state management tracking nodes
        window.GameState.playerHomeState = selectedHome;
        window.GameState.currentTheaterState = selectedHome;

        // Initialize every state as self-controlled (sovereign at game start)
        const allStates = window.coordinates?.features || [];
        allStates.forEach(f => {
            const n = (f.properties?.NAME || f.properties?.name || "").toLowerCase();
            if (n) window.GameState.stateControl[n] = { controller: n, originalOwner: n };
        });

        // Sync main interface control selectors
        const mainDropdown = document.getElementById("state-select");
        if (mainDropdown) mainDropdown.value = selectedHome;

        // Smoothly fade away menu block to uncover interactive strategy grids underneath
        startMenu.style.opacity = "0";
        setTimeout(() => {
            startMenu.remove(); // Safely clean container out of active memory tree
            launchActiveTacticalCanvas();
        }, 500);
    });
}

/**
 * Initializes interactive events and fires the Leaflet map engine canvas
 */
function launchActiveTacticalCanvas() {
    // 1. Spin up base map and layer groups
    initGlobalMapCanvas();

    // 1b. Initialize the road rendering canvas after map is ready
    setTimeout(() => {
        RoadRenderer.init('road-canvas');
        // Hook map events to resize canvas on zoom/pan
        if (window.map) {
            window.map.on('zoomend moveend', () => RoadRenderer.resize());
        }
    }, 100);

    // 2. Attach UI mode button listeners
    document.getElementById("strategic-view-btn").addEventListener("click", (e) => {
        window.GameState.currentViewMode = "strategic";
        e.target.classList.add("active-view-mode");
        document.getElementById("isolated-view-btn").classList.remove("active-view-mode");
        renderTheaterBoundaries();
    });

    document.getElementById("isolated-view-btn").addEventListener("click", (e) => {
        window.GameState.currentViewMode = "isolated";
        e.target.classList.add("active-view-mode");
        document.getElementById("strategic-view-btn").classList.remove("active-view-mode");
        renderTheaterBoundaries();
    });

    // 2b. Attach road building mode toggle
    const buildModeBtn = document.getElementById("build-mode-btn");
    if (buildModeBtn) {
        buildModeBtn.addEventListener("click", () => {
            // Only allow road building in player's home state
            const currentTheater = window.GameState.currentTheaterState?.toLowerCase();
            const homeState = window.GameState.playerHomeState?.toLowerCase();

            if (currentTheater !== homeState) {
                alert("⛔ You can only draw roads in your home state. Switch back to " + window.GameState.playerHomeState + " to draw roads.");
                return;
            }

            window.GameState.isDrawingFieldActive = !window.GameState.isDrawingFieldActive;
            // Reset any partially started road when toggling off
            if (!window.GameState.isDrawingFieldActive) {
                window.GameState.roadBuildStartNode = null;
            }
            buildModeBtn.textContent = `Draw Road: ${window.GameState.isDrawingFieldActive ? "ON — click two cities to connect" : "OFF"}`;
            buildModeBtn.style.background = window.GameState.isDrawingFieldActive ? "#00ff99" : "transparent";
            buildModeBtn.style.color = window.GameState.isDrawingFieldActive ? "#020617" : "#00ff99";
        });
    }

    // 2c. Undo / clear road buttons
    const undoRoadBtn = document.getElementById('undo-road-btn');
    if (undoRoadBtn) {
        undoRoadBtn.addEventListener('click', () => {
            if (window.GameState.activeRoads.length > 0) {
                window.GameState.activeRoads.pop();
            }
        });
    }
    const clearRoadsBtn = document.getElementById('clear-roads-btn');
    if (clearRoadsBtn) {
        clearRoadsBtn.addEventListener('click', () => {
            if (window.GameState.activeRoads.length > 0 && confirm('Remove all roads?')) {
                window.GameState.activeRoads = [];
            }
        });
    }

    // 2d. Road building is now handled via city node clicks in mapEngine.js

    // 3. Attach primary HUD dropdown modification listener
    const dropdown = document.getElementById("state-select");
    if (dropdown) {
        dropdown.addEventListener("change", (e) => {
            window.GameState.currentTheaterState = e.target.value;
            renderTheaterBoundaries();

            // Disable road building if switching to non-home state
            const buildModeBtn = document.getElementById("build-mode-btn");
            const isHomeState = e.target.value?.toLowerCase() === window.GameState.playerHomeState?.toLowerCase();

            if (buildModeBtn && !isHomeState) {
                window.GameState.isDrawingFieldActive = false;
                buildModeBtn.textContent = "Draw Road: Off";
                buildModeBtn.style.background = "transparent";
                buildModeBtn.style.color = "#64748b"; // Grayed out
                buildModeBtn.style.borderColor = "#334155";
                buildModeBtn.disabled = true;
                buildModeBtn.title = "Road construction only allowed in your home state";

                window.GameState.roadBuildStartNode = null;
            } else if (buildModeBtn) {
                buildModeBtn.disabled = false;
                buildModeBtn.style.color = "#00ff99";
                buildModeBtn.style.borderColor = "#00ff99";
                buildModeBtn.title = "";
            }
        });
    }

    // 4. Initialize drag resize algorithms for full Y-axis sidebar
    initializeSidebarDragMechanics();

    // 5. Run primary layer paint cycle
    renderTheaterBoundaries();

    // 5a. Ensure build button is enabled for home state
    const buildBtn = document.getElementById("build-mode-btn");
    if (buildBtn) {
        buildBtn.disabled = false;
        buildBtn.style.color = "#00ff99";
        buildBtn.style.borderColor = "#00ff99";
    }

    // 5b. Generate initial road network for player's home state
    initializeStartingRoadNetwork(window.GameState.playerHomeState);

    // 6. Start the autonomous AI simulation loop now that simulation parameters are unmasked
    StrategyAIEngine.initAIEngine();

    // 6b. Show diplomacy panel and start its refresh cycle (matches AI heartbeat)
    const diploPanel = document.getElementById('diplomacy-intel-panel');
    if (diploPanel) diploPanel.style.display = 'block';
    renderDiplomacyIntelPanel();
    setInterval(renderDiplomacyIntelPanel, 30000);

    // 7. Initialize Centralized Framework Processing Ticker (60 FPS Simulation Clock)
    initializeCoreSimulationTicker();
}

/**
 * Generates initial road network connecting top cities and capital for a state
 */
function initializeStartingRoadNetwork(stateName) {
    const cityLibrary = window.realCitiesLibrary;
    if (!cityLibrary || !stateName) return;

    // Find the state's cities (case-insensitive match)
    const stateKey = Object.keys(cityLibrary).find(
        key => key.toLowerCase() === stateName.toLowerCase()
    );
    if (!stateKey) return;

    const cities = cityLibrary[stateKey];
    if (!cities || cities.length < 2) return;

    // Determine capital name from registry
    const capitalRegistry = {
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

    const capitalName = capitalRegistry[stateName.toLowerCase()];
    const capitalCity = cities.find(c => c.name.toLowerCase() === capitalName);

    // Sort cities by population
    const sortedByPop = [...cities].sort((a, b) => b.population - a.population);
    const largest = sortedByPop[0];
    const secondLargest = sortedByPop[1];

    // Helper to create a road path
    const createRoadPath = (cityA, cityB) => {
        return [
            [cityA.lat, cityA.lng],
            [cityB.lat, cityB.lng]
        ];
    };

    // Build initial road network
    if (capitalCity) {
        const isCapitalTopTwo = (capitalCity.name === largest.name || capitalCity.name === secondLargest.name);

        if (isCapitalTopTwo) {
            // Just connect largest to second largest
            window.GameState.activeRoads.push(createRoadPath(largest, secondLargest));
            console.log(`⚓ Road Network: Connected ${largest.name} to ${secondLargest.name}`);
        } else {
            // Triangle network: largest-2nd, largest-capital, 2nd-capital
            window.GameState.activeRoads.push(createRoadPath(largest, secondLargest));
            window.GameState.activeRoads.push(createRoadPath(largest, capitalCity));
            window.GameState.activeRoads.push(createRoadPath(secondLargest, capitalCity));
            console.log(`⚓ Road Network: Triangle connecting ${largest.name}, ${secondLargest.name}, ${capitalCity.name}`);
        }
    } else {
        // No capital found, just connect top two
        window.GameState.activeRoads.push(createRoadPath(largest, secondLargest));
        console.log(`⚓ Road Network: Connected ${largest.name} to ${secondLargest.name}`);
    }
}

/**
 * Checks if a lat/lng coordinate is within the player's home state boundaries
 */
function isCoordinateInPlayerState(lat, lng) {
    const playerState = window.GameState.playerHomeState;
    if (!playerState || !window.coordinates || !window.coordinates.features) return false;

    const geojsonData = window.coordinates;
    const playerFeature = geojsonData.features.find(f => {
        const name = f.properties?.NAME || f.properties?.name || "";
        return name.toLowerCase() === playerState.toLowerCase();
    });

    if (!playerFeature || !playerFeature.geometry) return false;

    // Simple bounds check using coordinate extent
    const geometry = playerFeature.geometry;

    if (geometry.type === "Polygon") {
        return isPointInPolygon([lng, lat], geometry.coordinates[0]);
    } else if (geometry.type === "MultiPolygon") {
        for (const polygon of geometry.coordinates) {
            if (isPointInPolygon([lng, lat], polygon[0])) return true;
        }
    }

    return false;
}

/**
 * Ray casting algorithm to check if point is inside polygon
 */
function isPointInPolygon(point, polygon) {
    const [x, y] = point;
    let inside = false;

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i];
        const [xj, yj] = polygon[j];

        if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
            inside = !inside;
        }
    }

    return inside;
}

/**
 * Road drawing is now handled via city node click-to-connect in mapEngine.js.
 * This function is kept as a no-op for compatibility.
 */
function setupRoadConstructionHandlers() {
    // Node-to-node road building — handled in renderTacticalCityNodes (mapEngine.js)
}

/**
 * Centralized Application Loop running game time progressions, clock-locked
 * diplomacy updates, velocity modulation scanning, and canvas canvas states.
 */
function initializeCoreSimulationTicker() {
    function executeTickFrame() {
        // Step A: Render roads on the canvas overlay
        RoadRenderer.render();

        // Step B: Increment the global integer game days tracking variable
        window.GameState.globalElapsedDays += 1;

        // Step C: Evaluate global time-locked diplomatic constraints (Day 300 Hard Lock)
        if (window.GameState.globalElapsedDays < 300) {
            window.GameState.diplomaticRuleLock = true;
            // The StrategyAIEngine reads this flag to restrict war states and force containment behaviors
        } else if (window.GameState.diplomaticRuleLock) {
            window.GameState.diplomaticRuleLock = false;
            console.log("🚨 FRAMEWORK NOTIFICATION: Day 300 Reached. Diplomatic engine unchained.");
        }

        // Keep loop execution recycling smoothly
        window.requestAnimationFrame(executeTickFrame);
    }

    // Fire the calculation loop chain
    window.requestAnimationFrame(executeTickFrame);
}

/**
 * Handles X-Axis resizing mechanics when dragging the vertical divider bar
 */
function initializeSidebarDragMechanics() {
    const divider = document.getElementById("resize-divider");
    const sidebar = document.getElementById("tactical-sidebar");
    let isDragging = false;

    if (!divider || !sidebar) return;

    // Listen for mousedown on the divider to begin resizing
    divider.addEventListener("mousedown", (e) => {
        isDragging = true;
        divider.classList.add("dragging");
        document.body.style.userSelect = "none"; // Block text highlight bugs while dragging
        document.body.style.cursor = "col-resize";
    });

    // Track cursor adjustments cross-window
    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        // Calculate inverse distance window coordinates relative to right screen boundary
        const computedWidth = window.innerWidth - e.clientX;
        const totalPercentage = (computedWidth / window.innerWidth) * 100;

        // Enforce hard layout constraints (Scale limits bounded strictly between 15% and 75%)
        if (totalPercentage >= 15 && totalPercentage <= 75) {
            sidebar.style.width = `${totalPercentage}%`;
            
            // Critical Step: Force Leaflet update to prevent map rendering squash distortion
            if (window.map) {
                window.map.invalidateSize();
            }
        }
    });

    // Clean up click hooks on mouse release
    window.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        divider.classList.remove("dragging");
        document.body.style.userSelect = "auto";
        document.body.style.cursor = "default";
    });
}

/**
 * Nations Intel Panel — renders current AI phase and personality for every nation.
 * Refreshes every 30s in sync with the AI heartbeat.
 */
function renderDiplomacyIntelPanel() {
    const container = document.getElementById('diplomacy-intel-content');
    const stamp     = document.getElementById('diplo-last-update');
    if (!container) return;

    const justifications = window.DiplomacyState?.justifications;
    if (!justifications || Object.keys(justifications).length === 0) {
        container.innerHTML = '<p style="color:#475569;margin:0;">No intel available yet.</p>';
        return;
    }

    const phaseStyle = {
        NEUTRAL:   { bg: '#0f172a', border: '#334155', text: '#64748b', label: 'Neutral'      },
        BUILDING:  { bg: '#0f1f3b', border: '#3b82f6', text: '#60a5fa', label: 'Building Up'  },
        PLOTTING:  { bg: '#2d1a00', border: '#f59e0b', text: '#f59e0b', label: 'Plotting'     },
        AT_WAR:    { bg: '#2d0000', border: '#ef4444', text: '#ef4444', label: 'At War'        },
        CEASEFIRE: { bg: '#002d12', border: '#22c55e', text: '#22c55e', label: 'Ceasefire'    },
    };

    const phaseOrder = { AT_WAR: 0, PLOTTING: 1, BUILDING: 2, CEASEFIRE: 3, NEUTRAL: 4 };

    const sorted = Object.entries(justifications).sort((a, b) =>
        (phaseOrder[a[1].currentObjective] ?? 5) - (phaseOrder[b[1].currentObjective] ?? 5)
    );

    let html = '';
    for (const [name, mem] of sorted) {
        const phase   = mem.currentObjective || 'NEUTRAL';
        const st      = phaseStyle[phase] || phaseStyle.NEUTRAL;
        const abbr    = typeof window.getStateAbbr  === 'function' ? window.getStateAbbr(name)  : name.slice(0,2).toUpperCase();
        const color   = typeof window.getStateColor === 'function' ? window.getStateColor(name) : '#64748b';
        const persona = mem.aiPersonality ? mem.aiPersonality.charAt(0).toUpperCase() + mem.aiPersonality.slice(1) : '?';
        const target  = mem.targetTheater ? ` ➜ <span style="color:#fbbf24;">${mem.targetTheater.toUpperCase()}</span>` : '';

        html += `
        <div style="display:flex;align-items:center;gap:7px;margin-bottom:5px;padding:5px 8px;
                    background:${st.bg};border-radius:3px;border-left:3px solid ${st.border};">
            <div style="width:24px;height:15px;background:${color};border-radius:1px;flex-shrink:0;
                        display:flex;align-items:center;justify-content:center;">
                <span style="color:#fff;font-size:6px;font-weight:bold;font-family:monospace;letter-spacing:0.3px;">${abbr}</span>
            </div>
            <div style="flex:1;min-width:0;line-height:1.4;">
                <div style="color:#cbd5e1;font-weight:bold;font-size:0.78em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${name.toUpperCase()}${target}
                </div>
                <div style="color:${st.text};font-size:0.7em;">${st.label} &middot; ${persona}</div>
            </div>
        </div>`;
    }

    container.innerHTML = html;
    if (stamp) {
        const now = new Date();
        stamp.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`;
    }
}

// Ensure elements exist in DOM layout architecture before execution processing runs
if (document.readyState === 'complete') {
    bootstrapGameEngine();
} else {
    window.addEventListener("load", bootstrapGameEngine);
}