/**
 * Grand Strategy Command Theater - movement.js
 * Curved Road Spline Engines, A* Pathfinding snaps, & Unit Scaling Ratio Integrations
 */

 window.MovementEngine = {
    
    // ============================================================================
    // 1. TASK FORCE MACRO-TO-MICRO ZOOM CONVERSION MATHEMATICS
    // ============================================================================
    /**
     * Converts macro map army totals into discrete tactical 10x10 city grid assets
     * Ruleset: Min 100 troops for world-map deployment. Scales on 1:10 structural ratio.
     */
    calculateCityGridScale: function(taskForceId) {
        const tf = window.GameState.activeTaskForces.find(t => t.id === taskForceId);
        if (!tf) return null;

        // Count base manpower verification
        const totalInfantry = tf.composition["Soldiers"] || 0;
        if (totalInfantry < 100) {
            console.warn(`⚠️ Combat Error: Task Force ${tf.name} fails the 100-Troop Rule requirement.`);
            return null;
        }

        const gridScaleDeployment = {
            infantrySquads: Math.floor(totalInfantry / 10), // 1:10 scale to squads
            tankPlatoons:   Math.floor((tf.composition["Tanks"] || 0) / 10), // 1:10 scale to platoons
            artilleryBatteries: Math.floor((tf.composition["Artillery"] || 0) / 5)
        };

        console.log(`📊 Scaling macro assets into tactical assets:`, gridScaleDeployment);
        return gridScaleDeployment;
    },

    // ============================================================================
    // 2. ACTIVE GARRISON VS CRATE STORAGE LOGISTICS MACHINE
    // ============================================================================
    /**
     * Handles city storage allocation limits and operational structural vulnerabilities
     */
    processCityGarrisonStructure: function(cityData, infrastructureLevel = 1) {
        const activeCap = infrastructureLevel * 3; // Level 1 supports 3 active units
        
        // Initialize structural storage fields dynamically if empty
        if (!cityData.activeGarrison) cityData.activeGarrison = [];
        if (!cityData.warehouseStorage) cityData.warehouseStorage = [];

        console.log(`🏰 Processing ${cityData.name} Defense Infrastructure. Active Cap: ${activeCap}`);
        
        // Safety mitigation: shift overflow units directly into reserve crate inventory
        while (cityData.activeGarrison.length > activeCap) {
            const pushedUnit = cityData.activeGarrison.pop();
            pushedUnit.isCombatAsset = false; // Stored units cannot engage in urban combat grids
            cityData.warehouseStorage.push(pushedUnit);
            console.warn(`📦 Garrison limit breached. Boxing unit into warehouse storage arrays.`);
        }
    },

    /**
     * Activates a stored reserve asset into active duty with a fixed 2-day organization delay
     */
    deployStoredUnitToGrid: function(cityData, warehouseUnitIndex) {
        if (!cityData.warehouseStorage || !cityData.warehouseStorage[warehouseUnitIndex]) return;
        
        const unit = cityData.warehouseStorage[warehouseUnitIndex];
        unit.deploymentTimerDays = 2; // Fixed Deployment Delay constraint rule
        
        console.log(`⏱️ Initializing mobilization sequences. 2-Day Delay mapped to: ${unit.type}`);
        return unit;
    },

    // ============================================================================
    // 3. CURVED ROAD SPLINE ENGINES & THE 5X VELOCITY MULTIPLIER
    // ============================================================================
    /**
     * Calculates distance between current coordinate and a vector road segment to snap units
     */
    evaluateSplineVelocityBoost: function(taskForceId, currentWeatherCondition = "Clear") {
        const tf = window.GameState.activeTaskForces.find(t => t.id === taskForceId);
        if (!tf) return 1.0;

        let onRoad = false;
        let roadType = "Dirt";

        // Check if task force coordinate coordinates snap onto any registered road spline paths
        window.GameState.roadNetworkSplines.forEach(spline => {
            spline.pathPoints.forEach(coord => {
                const distanceDelta = Math.sqrt(Math.pow(tf.lat - coord[0], 2) + Math.pow(tf.lng - coord[1], 2));
                if (distanceDelta < 0.05) { // Snapping tolerance parameter matrix
                    onRoad = true;
                    roadType = spline.type;
                }
            });
        });

        if (!onRoad) {
            tf.velocityMultiplier = 1.0; // Base terrain speed vector
            return 1.0;
        }

        // Apply engineering level modifications
        if (roadType === "Dirt") {
            // Weather modifier mechanics down to 1x if mud or heavy snow systems engage
            if (currentWeatherCondition === "Mud" || currentWeatherCondition === "Snow") {
                tf.velocityMultiplier = 1.0;
                console.log(`🌧️ Weather Slowdown: Dirt Road grid choked by rain/snow mud. Boost neutralized.`);
            } else {
                tf.velocityMultiplier = 5.0; // Standard 5x structural boost
            }
        } else if (roadType === "Paved Highway") {
            tf.velocityMultiplier = 5.0; // Paved roads grant permanent year-round 5x immunity
            console.log(`🛣️ Logistics Clear: High-grade pavement ignores weather constraints.`);
        }

        return tf.velocityMultiplier;
    },

    /**
     * Executes mathematical spline translation routing between entry gates and city vectors
     */
    routeThroughGateNode: function(cityGrid, entryGateName) {
        const gateMappingMatrix = {
            "North": { x: 5, y: 0, internalStreet: "Main Avenue" },
            "South": { x: 5, y: 9, internalStreet: "Main Avenue" },
            "East":  { x: 9, y: 5, internalStreet: "Broadway Blvd" },
            "West":  { x: 0, y: 5, internalStreet: "Broadway Blvd" }
        };

        const targetGate = gateMappingMatrix[entryGateName];
        console.log(`🚧 Intersecting Entry Gate Node: [${entryGateName} Gate] mapped to Grid Coordinate: [${targetGate.x}, ${targetGate.y}]`);
        return targetGate;
    }
};