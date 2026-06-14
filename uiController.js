/**
 * Grand Strategy Command Theater - uiController.js
 * Centralizes DOM Manipulation, Panel Resizing, Template Generation, and Sidebar Buffers
 */

 window.UIController = {
    /**
     * Refreshes the side HUD sidebar with node intel or deployment buttons.
     */
    updateSidebarPanel: function(cityData, stateName, soldiersCount, tanksCount, isObserverModeActive, isCapitalNode) {
        const panel = document.getElementById('ucie-panel');
        const title = document.getElementById('ucie-city-title');
        const body = document.querySelector('#ucie-panel .panel-body');
  
        if (!panel || !body || !title) return;
  
        // Set Header Title contextually
        title.innerText = isObserverModeActive ? `👁️ Viewing: ${cityData.name}` : `${cityData.name}`;
  
        const populationNum = cityData.population ? cityData.population.toLocaleString() : "0";
        const strategicValueNum = cityData.strat_importance ?? 0;
        const currentOccupier = window.GameState?.theaterOwnership[stateName]?.faction || "Neutral";
  
        let actionHTML = '';
  
        if (isObserverModeActive) {
            actionHTML = `
                <div style="margin-top: 10px; background: rgba(245, 158, 11, 0.05); padding: 12px; border-radius: 4px; border: 1px dashed #f59e0b; text-align: center;">
                    <span style="color: #f59e0b; font-size: 0.75rem; font-weight: bold; display: block; letter-spacing: 0.5px;">Observer Mode</span>
                    <span style="color: #94a3b8; font-size: 0.7rem; display: block; margin-top: 4px;">You can only view this area — it is not your state.</span>
                </div>
            `;
        } else {
            if (isCapitalNode) {
                actionHTML = `
                    <div style="margin-top: 10px; background: rgba(0, 255, 153, 0.08); padding: 12px; border-radius: 4px; border: 1px solid #00ff99;">
                        <span style="color: #00ff99; font-size: 0.75rem; font-weight: bold; display: block; letter-spacing: 0.5px; text-align: center; margin-bottom: 8px;">🚀 Deploy Units</span>
                        <button onclick="window.handleGarrisonDeployment('${cityData.name.replace(/'/g, "\\'")}', ${soldiersCount}, ${tanksCount})" 
                                style="width: 100%; background: linear-gradient(135deg, #00ff99 0%, #00bbcc 100%); border: none; color: #090d16; padding: 10px; font-weight: bold; font-size: 0.8rem; border-radius: 4px; cursor: pointer; letter-spacing: 0.5px;">
                            Send Units
                        </button>
                    </div>
                `;
            } else {
                actionHTML = `
                    <div style="margin-top: 10px; background: rgba(30, 41, 59, 0.4); padding: 12px; border-radius: 4px; border: 1px dashed #334155; text-align: center;">
                        <span style="color: #94a3b8; font-size: 0.75rem; font-weight: bold; display: block; letter-spacing: 0.5px;">Non-capital city</span>
                        <span style="color: #64748b; font-size: 0.7rem; display: block; margin-top: 4px;">Units can only be deployed from the capital city.</span>
                    </div>
                `;
            }
        }
  
        // Apply HTML directly to DOM pipeline
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 12px;">
                <div id="factory-slots-display" style="color: ${isObserverModeActive ? '#f59e0b' : '#00ffcc'}; background: ${isObserverModeActive ? 'rgba(245,158,11,0.05)' : 'rgba(0,255,204,0.05)'}; border-color: ${isObserverModeActive ? 'rgba(245,158,11,0.2)' : 'rgba(0,255,204,0.2)'};">
                    <strong>Population:</strong> ${populationNum}
                </div>
                
                <div style="background: rgba(30, 41, 59, 0.4); padding: 10px; border-radius: 4px; border: 1px solid #1e293b;">
                    <span style="color: #64748b; font-size: 0.75rem; font-weight: bold; display: block; letter-spacing: 0.5px;">Controlled By</span>
                    <span style="color: #f1f5f9; font-family: monospace; font-weight: bold; font-size: 1.1rem; text-transform: uppercase;">${currentOccupier}</span>
                </div>
  
                <div style="display: flex; gap: 8px;">
                    <div style="flex: 1; background: rgba(30, 41, 59, 0.4); padding: 10px; border-radius: 4px; border: 1px solid #1e293b; text-align: center;">
                        <span style="color: #64748b; font-size: 0.7rem; font-weight: bold; display: block; letter-spacing: 0.5px;">Soldiers</span>
                        <span style="color: #ef4444; font-family: monospace; font-weight: bold; font-size: 1.2rem;">${soldiersCount.toLocaleString()}</span>
                    </div>
                    <div style="flex: 1; background: rgba(30, 41, 59, 0.4); padding: 10px; border-radius: 4px; border: 1px solid #1e293b; text-align: center;">
                        <span style="color: #64748b; font-size: 0.7rem; font-weight: bold; display: block; letter-spacing: 0.5px;">Tanks</span>
                        <span style="color: #3b82f6; font-family: monospace; font-weight: bold; font-size: 1.2rem;">${tanksCount.toLocaleString()}</span>
                    </div>
                </div>
  
                <div style="background: rgba(30, 41, 59, 0.4); padding: 10px; border-radius: 4px; border: 1px solid #1e293b;">
                    <span style="color: #64748b; font-size: 0.75rem; font-weight: bold; display: block; letter-spacing: 0.5px;">Strategic Value</span>
                    <span style="color: #ffcc00; font-family: monospace; font-weight: bold; font-size: 1.1rem;">${strategicValueNum}</span>
                </div>
  
                ${actionHTML}
            </div>
        `;
  
        // Slide out side HUD smoothly
        panel.classList.remove('panel-shrunk');
    },
  
    /**
     * Flips view active visual highlight borders on your top bar toggle array buttons.
     */
    refreshViewButtons: function(modeName) {
        const stratBtn = document.getElementById('view-btn-strategic');
        const isoBtn = document.getElementById('view-btn-isolated');
        
        if (!stratBtn || !isoBtn) return;
  
        if (modeName === "strategic") {
            stratBtn.style.background = "#00ffcc";
            stratBtn.style.color = "#090d16";
            isoBtn.style.background = "#1e293b";
            isoBtn.style.color = "#94a3b8";
        } else {
            isoBtn.style.background = "#00ffcc";
            isoBtn.style.color = "#090d16";
            stratBtn.style.background = "#1e293b";
            stratBtn.style.color = "#94a3b8";
        }
    }
  };