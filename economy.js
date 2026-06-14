/**
 * Global Command Theater - economy.js
 * Industrial Manufacturing Queues, Resource Processing & Sliders
 */

// ============================================================================
// 1. INITIAL BASELINE ALLOCATION FACTORY BUILDER
// ============================================================================
// Runs once at game start to set up industrial metrics for every region
window.initializeRegionalLedgers = function(statesList, realCitiesLibrary, wikipedia2025PopulationData) {
    statesList.forEach(state => {
        const population = wikipedia2025PopulationData[state] || 100000;
        const totalSoldiers = Math.floor(population / 100);
        
        // Register raw values and initial industry weights to the global state
        window.GameState.stateFinancialLedger[state] = {
            budget: 75000000,
            initialSoldiers: totalSoldiers,
            population: population,
            rawIron: 1200,
            crudeOil: 900,
            manufacturedGear: 400,
            industrialStability: 100,
            allocatedWorkers: Math.floor(population * 0.15),
            workforceSliderValue: 50 // Balance percent: 0 = Pure Industry, 100 = Pure Military Pool
        };
  
        // Set up slots and empty production arrays for every internal city hub
        const cities = realCitiesLibrary[state] || [];
        cities.forEach(city => {
            window.GameState.cityAssetLedger[city.name] = {
                factorySlotsMax: city.population > 1000000 ? 4 : 2,
                activeFactories: ["Standard Assembly Node"], // default starting asset
                localStability: 100,
                prosperityIndex: 1.0,
                isEncircled: false,
                productionQueue: [], // Collection array for active tank/soldier production lines
                entrenchmentLevel: 0,
                hasPort: city.HasCoastalPort || false
            };
        });
    });
    console.log("🏭 Resource ledgers and fabrication assets mapped to GameState.");
  };
  
  // ============================================================================
  // 2. DAILY ECONOMY TICK CALCULATOR (RUNS ON EVERY TICK IN MAIN.JS)
  // ============================================================================
  window.processDailyEconomy = function() {
    const GameState = window.GameState;
    const player = GameState.playerFaction;
  
    // Loop through every single nation to harvest resources and process line work
    for (let state in GameState.stateFinancialLedger) {
        const ledger = GameState.stateFinancialLedger[state];
        
        // Workforce Modifier: 0 score means max industrial efficiency scale factor
        const industrialEfficiency = (100 - ledger.workforceSliderValue) / 50; 
        
        // Passive daily mineral updates modified by current industrial worker bias
        ledger.rawIron += Math.floor(45 * industrialEfficiency);
        ledger.crudeOil += Math.floor(35 * industrialEfficiency);
  
        // Find and process every city belonging to this territory block
        for (let cityName in GameState.cityAssetLedger) {
            const tracking = GameState.cityAssetLedger[cityName];
            
            // Bypass logic loops entirely if the operational zone is cut off by enemy paint lines
            if (tracking.isEncircled) continue;
  
            // A. Process Unit Assembly Countdown Arrays
            if (tracking.productionQueue.length > 0) {
                let activeJob = tracking.productionQueue[0];
                activeJob.daysRemaining--;
  
                // Check if manufacturing phase has run to completion
                if (activeJob.daysRemaining <= 0) {
                    tracking.productionQueue.shift(); // Remove the completed payload
                    
                    // Route to deployment system handling
                    if (typeof window.deliverAssembledUnitAsset === 'function') {
                        window.deliverAssembledUnitAsset(cityName, activeJob.unitType, state);
                    }
                }
            }
  
            // B. Process Passive Factory Processing Yield Lines
            if (tracking.activeFactories.length > 0) {
                tracking.activeFactories.forEach(() => {
                    // Consume raw resources to generate finished military components
                    if (ledger.rawIron >= 30 && ledger.crudeOil >= 20) {
                        ledger.rawIron -= 30;
                        ledger.crudeOil -= 20;
                        ledger.manufacturedGear += Math.floor(15 * industrialEfficiency);
                        ledger.budget += 30000; // Generate state funding value
                    } else {
                        // Infrastructure begins fracturing if line fuel is missing
                        tracking.localStability = Math.max(20, tracking.localStability - 4);
                    }
                });
            }
        }
  
        // C. Process Daily Treasury Taxes and Army Upkeep Maintenance Drains
        let totalFieldTroops = 0;
        GameState.taskForces.forEach(tf => {
            if (tf.factionOwner === state) totalFieldTroops += tf.soldiers;
        });
  
        const upkeepCost = Math.floor((ledger.initialSoldiers + totalFieldTroops) * 0.55);
        const grossTax = Math.floor(ledger.population * 0.05);
        ledger.budget = Math.floor((ledger.budget - upkeepCost) + grossTax);
    }
  };
  
  // ============================================================================
  // 3. PRODUCTION QUEUE MANAGEMENT SYSTEM
  // ============================================================================
  window.queueUnitAssembly = function(cityName, unitType, daysRequired, ironCost, oilCost) {
    const GameState = window.GameState;
    const player = GameState.playerFaction;
    const ledger = GameState.stateFinancialLedger[player];
    const tracking = GameState.cityAssetLedger[cityName];
  
    if (!tracking || !ledger) return false;
  
    // Boundary constraints verification
    if ((unitType === 'Destroyer' || unitType === 'Frigate') && !tracking.hasPort) {
        alert("❌ LANDLOCKED HUB ERROR: Cannot mount naval ship hulls without a Coastal Harbor Port.");
        return false;
    }
    if (ledger.rawIron < ironCost || ledger.crudeOil < oilCost) {
        alert("❌ RESOURCE DEFICIT: Insufficient Raw Iron or Crude Fuel reserves.");
        return false;
    }
  
    // Spend raw materials and queue up the assembly blueprint
    ledger.rawIron -= ironCost;
    ledger.crudeOil -= oilCost;
  
    tracking.productionQueue.push({
        unitType: unitType,
        daysRemaining: daysRequired,
        totalDuration: daysRequired
    });
  
    console.log(`🏭 Assembly link established at ${cityName} for [${unitType.toUpperCase()}]`);
    return true;
  };
  
  // ============================================================================
  // 4. FACTORY EXPANSION MODULE
  // ============================================================================
  window.upgradeCityFactorySlot = function(cityName, factoryType) {
    const GameState = window.GameState;
    const player = GameState.playerFaction;
    const ledger = GameState.stateFinancialLedger[player];
    const tracking = GameState.cityAssetLedger[cityName];
  
    if (!tracking || !ledger) return;
  
    if (tracking.activeFactories.length >= tracking.factorySlotsMax) {
        alert("❌ UPGRADE FAULT: Maximum structural slot utilization reached for this urban layout.");
        return;
    }
    if (ledger.budget < 15000000) {
        alert("❌ TREASURY SHORTAGE: Industrial expansions require $15,000,000 baseline funds.");
        return;
    }
  
    // Deduct cost and add new production node
    ledger.budget -= 15000000;
    tracking.activeFactories.push(factoryType);
    tracking.prosperityIndex += 0.25;
    
    console.log(`🏗️ Structural upgrade processed at ${cityName}: Added ${factoryType}.`);
  };