/**
 * Grand Strategy Command Theater - strategyAI.js
 * Realistic Autonomous AI Engine — Nations build, plot, and fight on realistic timelines
 */

 import { VelocityPhysics } from './velocityPhysics.js';

 export const StrategyAIEngine = {
     aiHeartbeatTimer: null,
 
     // Four distinct personalities — each nation gets one assigned at game start
     personalityProfiles: ["aggressive", "diplomatic", "isolationist", "opportunist"],
 
     // Cooldown (ms) before a nation can launch another invasion
     invasionCooldown: 90000, // 90 seconds between invasions
     activeInvasions: {},
 
     initAIEngine() {
         console.log("🌍 Strategy AI: Nations initializing...");
         // Tick every 30 real seconds — wars take real time to develop
         this.aiHeartbeatTimer = setInterval(() => {
             if (window.DiplomacyState && window.DiplomacyState.gameStarted) {
                 this.executeGlobalAILogicTick();
             }
         }, 30000);
     },
 
     executeGlobalAILogicTick() {
         const cityLibrary = window.realCitiesLibrary;
         if (!cityLibrary) return;
 
         const playerState = window.DiplomacyState.playerHomeState.toLowerCase();
 
         Object.keys(cityLibrary).forEach(stateName => {
             if (stateName.toLowerCase().trim() === playerState) return;
             this.evaluateNationBehavior(stateName, cityLibrary[stateName], playerState);
         });
     },
 
     /**
      * Main state machine for each AI nation.
      * Phases: NEUTRAL → BUILDING → PLOTTING → AT_WAR → CEASEFIRE
      */
     evaluateNationBehavior(stateName, stateCities, playerState) {
         const stateKey = stateName.toLowerCase();
 
         // Initialize nation memory on first encounter
         if (!window.DiplomacyState.justifications[stateKey] ||
             !window.DiplomacyState.justifications[stateKey].aiPersonality) {
 
             const profile = this.personalityProfiles[
                 Math.floor(Math.random() * this.personalityProfiles.length)
             ];
             window.DiplomacyState.justifications[stateKey] = {
                 aiPersonality: profile,
                 currentObjective: "NEUTRAL",
                 targetTheater: null,
                 plotTicksRemaining: 0,
                 ceasefireTicksRemaining: 0,
                 warTickCount: 0,
                 invasionCount: 0
             };
             console.log(`🌐 [${stateName}] initialized as ${profile.toUpperCase()} nation`);
         }
 
         const mem = window.DiplomacyState.justifications[stateKey];
         const canInvade = (Date.now() - (this.activeInvasions[stateKey] || 0)) > this.invasionCooldown;
 
         // Per-personality plot probability per 30s tick:
         // aggressive: 4%, opportunist: 2%, diplomatic: 0.8%, isolationist: 0.2%
         const plotChances = {
             aggressive:   0.04,
             opportunist:  0.02,
             diplomatic:   0.008,
             isolationist: 0.002
         };
 
         switch (mem.currentObjective) {
 
             case "NEUTRAL":
                 // Nations spend time developing before they consider conflict
                 if (Math.random() < 0.15) { // 15% chance to advance to BUILDING each tick
                     mem.currentObjective = "BUILDING";
                     console.log(`🏗️ [${stateName}] is now building up its economy and military.`);
                 }
                 break;
 
             case "BUILDING":
                 // Internal buildup phase — nation grows stronger before considering war
                 const plotChance = plotChances[mem.aiPersonality] || 0.01;
                 if (Math.random() < plotChance) {
                     const target = this.selectGeographicTarget(stateName, playerState);
                     if (target) {
                         mem.currentObjective = "PLOTTING";
                         mem.targetTheater = target.toLowerCase();
                         // Plotting takes 4-8 ticks (2–4 real minutes) depending on personality
                         const baseTime = mem.aiPersonality === "aggressive" ? 4 : 7;
                         mem.plotTicksRemaining = baseTime + Math.floor(Math.random() * 3);
                         console.log(`🕵️ [${stateName}] (${mem.aiPersonality}) is building a case against [${target}]. Resolves in ${mem.plotTicksRemaining} ticks.`);
                     }
                 }
                 break;
 
             case "PLOTTING":
                 mem.plotTicksRemaining--;
                 if (mem.plotTicksRemaining <= 0) {
                     if (canInvade) {
                         mem.currentObjective = "AT_WAR";
                         mem.warTickCount = 0;
                         mem.invasionCount = 0;
                         console.log(`⚔️ [${stateName.toUpperCase()}] declares war on [${mem.targetTheater.toUpperCase()}]`);
                         this.launchInvasion(stateName, mem.targetTheater, stateCities);
                         this.activeInvasions[stateKey] = Date.now();
                         mem.invasionCount++;
                     } else {
                         // Cooldown not ready — wait another tick before declaring
                         mem.plotTicksRemaining = 1;
                     }
                 }
                 break;
 
             case "AT_WAR":
                 mem.warTickCount++;
 
                 // Reinforce occasionally — aggressive nations more often
                 const reinforceChance = mem.aiPersonality === "aggressive" ? 0.12 : 0.05;
                 const maxInvasions = mem.aiPersonality === "aggressive" ? 5 : 3;
 
                 if (mem.invasionCount < maxInvasions && canInvade && Math.random() < reinforceChance) {
                     this.launchInvasion(stateName, mem.targetTheater, stateCities);
                     this.activeInvasions[stateKey] = Date.now();
                     mem.invasionCount++;
                     console.log(`🔁 [${stateName}] reinforces attack on [${mem.targetTheater}] (wave ${mem.invasionCount})`);
                 }
 
                 // War naturally winds down — longer wars = higher ceasefire probability
                 // After 6 ticks (3 min), peace becomes increasingly likely
                 const ceasefireBase = mem.aiPersonality === "aggressive" ? 0.04 : 0.08;
                 const ceasefireChance = Math.min(ceasefireBase + (mem.warTickCount * 0.02), 0.35);
 
                 if (Math.random() < ceasefireChance || mem.warTickCount > 20) {
                     mem.currentObjective = "CEASEFIRE";
                     mem.ceasefireTicksRemaining = 3 + Math.floor(Math.random() * 4);
                     console.log(`☮️ [${stateName}] and [${mem.targetTheater}] enter ceasefire negotiations.`);
                 }
                 break;
 
             case "CEASEFIRE":
                 // Nations cool down before returning to normal behavior
                 mem.ceasefireTicksRemaining--;
                 if (mem.ceasefireTicksRemaining <= 0) {
                     mem.currentObjective = "BUILDING"; // Return to buildup, not immediate conflict
                     mem.targetTheater = null;
                     mem.warTickCount = 0;
                     mem.invasionCount = 0;
                     console.log(`🤝 [${stateName}] ceasefire concluded. Returning to development.`);
                 }
                 break;
         }
     },
 
     /**
      * Selects a target nation, strongly preferring geographic neighbors.
      * Uses capital city coordinates to estimate proximity.
      */
     selectGeographicTarget(originState, playerState) {
         const cityLib = window.realCitiesLibrary;
         const registry = {
             "alabama": "montgomery", "alaska": "juneau", "arizona": "phoenix",
             "arkansas": "little rock", "california": "sacramento", "colorado": "denver",
             "connecticut": "hartford", "delaware": "dover", "florida": "tallahassee",
             "georgia": "atlanta", "hawaii": "honolulu", "idaho": "boise",
             "illinois": "springfield", "indiana": "indianapolis", "iowa": "des moines",
             "kansas": "topeka", "kentucky": "frankfort", "louisiana": "baton rouge",
             "maine": "augusta", "maryland": "annapolis", "massachusetts": "boston",
             "michigan": "lansing", "minnesota": "st. paul", "mississippi": "jackson",
             "missouri": "jefferson city", "montana": "helena", "nebraska": "lincoln",
             "nevada": "carson city", "new hampshire": "concord", "new jersey": "trenton",
             "new mexico": "santa fe", "new york": "albany", "north carolina": "raleigh",
             "north dakota": "bismarck", "ohio": "columbus", "oklahoma": "oklahoma city",
             "oregon": "salem", "pennsylvania": "harrisburg", "rhode island": "providence",
             "south carolina": "columbia", "south dakota": "pierre", "tennessee": "nashville",
             "texas": "austin", "utah": "salt lake city", "vermont": "montpelier",
             "virginia": "richmond", "washington": "olympia", "west virginia": "charleston",
             "wisconsin": "madison", "wyoming": "cheyenne", "puerto rico": "san juan"
         };
 
         // Get origin capital coords
         const originKey = Object.keys(cityLib).find(k => k.toLowerCase() === originState.toLowerCase());
         if (!originKey) return null;
         const originCapName = registry[originState.toLowerCase()];
         const originCap = cityLib[originKey].find(c => c.name.toLowerCase() === originCapName);
         if (!originCap) return null;
 
         // Build weighted list — closer states get higher weight
         const candidates = [];
         Object.keys(cityLib).forEach(stateName => {
             const sl = stateName.toLowerCase();
             if (sl === originState.toLowerCase()) return;
 
             const capName = registry[sl];
             const cities = cityLib[stateName];
             const cap = cities && capName ? cities.find(c => c.name.toLowerCase() === capName) : cities?.[0];
             if (!cap) return;
 
             const dist = Math.sqrt(
                 Math.pow(parseFloat(cap.lat) - parseFloat(originCap.lat), 2) +
                 Math.pow(parseFloat(cap.lng) - parseFloat(originCap.lng), 2)
             );
 
             // Weight: close neighbors get up to 10x more weight than distant states
             // Player state is rarely targeted (0.15 weight multiplier)
             const isPlayer = sl === playerState;
             const distWeight = Math.max(0.5, 15 - dist); // Closer = higher weight
             const playerPenalty = isPlayer ? 0.15 : 1.0;
 
             candidates.push({ name: stateName, weight: distWeight * playerPenalty });
         });
 
         if (candidates.length === 0) return null;
 
         // Weighted random selection
         const totalWeight = candidates.reduce((sum, c) => sum + c.weight, 0);
         let roll = Math.random() * totalWeight;
         for (const c of candidates) {
             roll -= c.weight;
             if (roll <= 0) return c.name;
         }
         return candidates[candidates.length - 1].name;
     },
 
     /**
      * Deploys an AI nation's forces toward a target nation's capital
      */
     launchInvasion(attackerName, defenderName, attackerCities) {
         const startCity = attackerCities[0];
         if (!startCity) return;
 
         const startLat = parseFloat(startCity.lat);
         const startLng = parseFloat(startCity.lng);
 
         const defenderKey = Object.keys(window.realCitiesLibrary).find(
             k => k.toLowerCase() === defenderName.toLowerCase()
         );
         const targetCities = defenderKey ? window.realCitiesLibrary[defenderKey] : null;
         if (!targetCities || !targetCities[0]) return;
 
         const targetLat = parseFloat(targetCities[0].lat);
         const targetLng = parseFloat(targetCities[0].lng);
 
         if (!window.MapEngineRegistry) return;
 
         // Build flag-style AI marker for attacker nation
         const abbr = getStateAbbr(attackerName);
         const color = getStateColor(attackerName);
         const aiId = `ai-tf-${attackerName.toLowerCase().replace(/\s/g,'-')}-${Date.now()}`;
 
         const aiIcon = L.divIcon({
             className: 'custom-tf-marker-node hostile-ai-token',
             html: buildFlagMarkerHtml(abbr, color, true),
             iconSize: [38, 42],
             iconAnchor: [8, 42]
         });
 
         const aiMarker = L.marker([startLat, startLng], { icon: aiIcon }).addTo(window.map);
         window.MapEngineRegistry.activeTaskForces[aiId] = aiMarker;
 
         let progress = 0;
         const baseSteps = 150;
         let wasOnRoad = false;
 
         const ticker = setInterval(() => {
             const curLat = startLat + (targetLat - startLat) * progress;
             const curLng = startLng + (targetLng - startLng) * progress;
             const roads = window.GameState?.activeRoads || [];
             const onRoad = VelocityPhysics.isCoordinateNearRoad(curLat, curLng, roads);
             const speed = onRoad ? 5.0 : 1.0;
 
             if (onRoad !== wasOnRoad) {
                 console.log(`🤖 [${attackerName}] ${onRoad ? 'on road (5x)' : 'off road (1x)'}`);
             }
             wasOnRoad = onRoad;
             progress += (1 / baseSteps) * speed;
 
             if (progress >= 1) {
                 clearInterval(ticker);
                 aiMarker.setLatLng([targetLat, targetLng]);
                 // Forces have arrived — resolve the battle
                 const _mem = window.DiplomacyState?.justifications?.[attackerName.toLowerCase()];
                 const invNum = _mem ? _mem.invasionCount : 1;
                 StrategyAIEngine.resolveBattle(attackerName, defenderName, invNum, aiId, aiMarker);
             } else {
                 aiMarker.setLatLng([curLat, curLng]);
             }
         }, 30);
     },
 };
 
     /**
      * Combat resolution when AI forces reach their target.
      * Defender strength is proportional to state population.
      * Attacker strength grows with each successive invasion wave.
      */
     resolveBattle(attackerName, defenderName, invasionNum, markerId, marker) {
         const cityLib = window.realCitiesLibrary;
         const defKey  = Object.keys(cityLib || {}).find(k => k.toLowerCase() === defenderName.toLowerCase());
         const defCities = defKey ? cityLib[defKey] : [];
 
         // Defender base = total state population / 80k (simulates standing garrison)
         const popTotal = defCities.reduce((sum, c) => sum + (parseFloat(c.population) || 50000), 0);
         const defStrength = Math.max(5, Math.round(popTotal / 80000));
 
         // Attacker strength grows with each wave but with diminishing returns
         const atkStrength = Math.round(invasionNum * 18 + Math.random() * 14);
 
         // Both sides roll a battle modifier (0.65 – 1.35)
         const defRoll = defStrength * (0.65 + Math.random() * 0.70);
         const atkRoll = atkStrength * (0.65 + Math.random() * 0.70);
 
         const margin   = Math.abs(atkRoll - defRoll).toFixed(0);
         const atkWins  = atkRoll > defRoll;
 
         console.log(`⚔️ BATTLE: [${attackerName.toUpperCase()}] (${atkStrength}) vs [${defenderName.toUpperCase()}] (${defStrength}) — ${atkWins ? attackerName.toUpperCase() + " WINS" : defenderName.toUpperCase() + " HOLDS"} (margin: ${margin})`);
 
         if (atkWins) {
             // Attacker captures territory — paint the state
             if (typeof window.paintStateTerritory === "function") {
                 window.paintStateTerritory(defenderName, attackerName, "captured");
             }
             console.log(`🚩 [${attackerName.toUpperCase()}] has seized control of [${defenderName.toUpperCase()}]`);
         } else {
             // Defender holds — remove the invading task force
             if (marker && window.map) {
                 window.map.removeLayer(marker);
             }
             if (window.MapEngineRegistry?.activeTaskForces && markerId) {
                 delete window.MapEngineRegistry.activeTaskForces[markerId];
             }
             // Log the repelled invasion
             if (typeof window.paintStateTerritory === "function") {
                 window.paintStateTerritory(defenderName, defenderName, "repelled");
             }
             console.log(`🛡️ [${defenderName.toUpperCase()}] repelled the [${attackerName.toUpperCase()}] invasion`);
         }
 
         if (typeof window.renderBattleLog === "function") window.renderBattleLog();
     }
 };
 
 // ── Shared flag utilities (used by both AI and player task forces) ──────────
 
 const STATE_ABBREVIATIONS = {
     "alabama":"AL","alaska":"AK","arizona":"AZ","arkansas":"AR","california":"CA",
     "colorado":"CO","connecticut":"CT","delaware":"DE","florida":"FL","georgia":"GA",
     "hawaii":"HI","idaho":"ID","illinois":"IL","indiana":"IN","iowa":"IA","kansas":"KS",
     "kentucky":"KY","louisiana":"LA","maine":"ME","maryland":"MD","massachusetts":"MA",
     "michigan":"MI","minnesota":"MN","mississippi":"MS","missouri":"MO","montana":"MT",
     "nebraska":"NE","nevada":"NV","new hampshire":"NH","new jersey":"NJ",
     "new mexico":"NM","new york":"NY","north carolina":"NC","north dakota":"ND",
     "ohio":"OH","oklahoma":"OK","oregon":"OR","pennsylvania":"PA","rhode island":"RI",
     "south carolina":"SC","south dakota":"SD","tennessee":"TN","texas":"TX","utah":"UT",
     "vermont":"VT","virginia":"VA","washington":"WA","west virginia":"WV",
     "wisconsin":"WI","wyoming":"WY","puerto rico":"PR"
 };
 
 const FLAG_COLORS = [
     '#e63946','#2a9d8f','#e9c46a','#f4a261','#264653',
     '#6a4c93','#1982c4','#8ac926','#ff595e','#3a86ff',
     '#fb5607','#06d6a0','#118ab2','#ffd166','#ef476f'
 ];
 
 function getStateAbbr(stateName) {
     return STATE_ABBREVIATIONS[stateName.toLowerCase()] || stateName.slice(0,2).toUpperCase();
 }
 
 function getStateColor(stateName) {
     let hash = 0;
     for (const c of stateName.toLowerCase()) hash = (hash * 31 + c.charCodeAt(0)) & 0xffff;
     return FLAG_COLORS[hash % FLAG_COLORS.length];
 }
 
 function buildFlagMarkerHtml(abbr, color, isHostile = false) {
     const borderColor = isHostile ? '#ef4444' : '#ffffff';
     const badge = isHostile
         ? `<div style="position:absolute;bottom:-6px;left:3px;background:#ef4444;color:#fff;font-size:7px;font-weight:bold;padding:1px 3px;border-radius:2px;font-family:monospace;">!</div>`
         : '';
     return `
         <div style="position:relative;width:38px;height:42px;">
             <div style="position:absolute;left:2px;top:2px;width:2px;height:40px;background:#94a3b8;border-radius:1px;"></div>
             <div style="position:absolute;left:4px;top:2px;width:32px;height:20px;background:${color};border:1.5px solid ${borderColor};border-radius:2px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.6);">
                 <span style="color:#fff;font-size:9px;font-weight:bold;font-family:monospace;text-shadow:0 1px 3px rgba(0,0,0,0.9);letter-spacing:0.5px;">${abbr}</span>
             </div>
             ${badge}
         </div>`;
 }
 
 // Expose so mapEngine can use them
 window.getStateAbbr = getStateAbbr;
 window.getStateColor = getStateColor;
 window.buildFlagMarkerHtml = buildFlagMarkerHtml;
 