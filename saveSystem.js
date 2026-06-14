/**
 * Grand Strategy Command Theater - saveSystem.js
 * Manages State Serialization, LocalStorage Ledger, and Background Autosaving
 */

 window.SaveSystem = {
    LOCAL_STORAGE_KEY: "GCT_Saved_Theater",
    autosaveTimer: null,
  
    /**
     * Packages current GameState and writes it to browser storage.
     */
    saveGame: function() {
        if (!window.GameState || !window.GameState.playerHomeState) {
            console.warn("💾 Save aborted: GameState is uninitialized.");
            return false;
        }
  
        try {
            const savePackage = {
                timestamp: Date.now(),
                playerHomeState: window.GameState.playerHomeState,
                currentTheaterState: window.GameState.currentTheaterState,
                theaterOwnership: window.GameState.theaterOwnership,
                activeTaskForces: window.GameState.activeTaskForces
            };
  
            localStorage.setItem(this.LOCAL_STORAGE_KEY, JSON.stringify(savePackage));
            console.log("💾 Telemetry written to LocalStorage safely.");
            return true;
        } catch (error) {
            console.error("❌ Save Failure: Data formatting exception.", error);
            return false;
        }
    },
  
    /**
     * Reads saved data and pushes it back into the active GameState.
     */
    loadGame: function() {
        try {
            const rawData = localStorage.getItem(this.LOCAL_STORAGE_KEY);
            if (!rawData) {
                console.log("💾 No pre-existing operation records found in cache.");
                return false;
            }
  
            const savePackage = JSON.parse(rawData);
            
            // Re-inflate game configurations
            window.GameState.playerHomeState = savePackage.playerHomeState;
            window.GameState.currentTheaterState = savePackage.currentTheaterState;
            window.GameState.theaterOwnership = savePackage.theaterOwnership;
            window.GameState.activeTaskForces = savePackage.activeTaskForces || [];
            window.GameState.isTheaterLocked = true;
  
            console.log(`💾 Reloaded session data from: ${new Date(savePackage.timestamp).toLocaleTimeString()}`);
            return true;
        } catch (error) {
            console.error("❌ Load Failure: Corrupted registry string.", error);
            return false;
        }
    },
  
    /**
     * Formats current profile cache data.
     */
    clearSave: function() {
        localStorage.removeItem(this.LOCAL_STORAGE_KEY);
        console.log("💾 Cleared local dashboard variables.");
    },
  
    /**
     * Starts a silent background thread to save progress every 60 seconds.
     */
    startAutosaveLoop: function(intervalMs = 60000) {
        if (this.autosaveTimer) clearInterval(this.autosaveTimer);
        
        this.autosaveTimer = setInterval(() => {
            if (window.GameState && window.GameState.isTheaterLocked) {
                this.saveGame();
            }
        }, intervalMs);
        console.log(`⏱️ Background autosave worker loaded (${intervalMs / 1000}s cycle).`);
    }
  };
  
  // Start the daemon loop automatically upon file compile
  window.SaveSystem.startAutosaveLoop();