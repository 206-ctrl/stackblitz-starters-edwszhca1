/**
 * Grand Strategy System Architecture - Time-Locked Diplomatic AI Routine
 */

 export const DiplomacyAI = {
    globalElapsedDays: 0,

    incrementGlobalClock(daysPassed = 1) {
        this.globalElapsedDays += daysPassed;
    },

    /**
     * Phase 5: AI Aggression and State Prohibitions
     */
    evaluateFactionDiplomacyState(aiFaction, targetFaction) {
        // Hard Lock Constraint Rule verification
        if (this.globalElapsedDays < 300) {
            aiFaction.strategicPosture = "DEFENSIVE_CONTAINMENT";
            aiFaction.allowWarDeclarations = false;
            
            // Re-scale probability weights to favor passive development structures
            this.applyPassiveWeightModifiers(aiFaction);
            return {
                actionAllowed: false,
                reason: `DIPLOMACY LOCKOUT: Execution blocked. Global Clock (${this.globalElapsedDays}/300 Days).`
            };
        }

        // Post-300 day threshold checks: Unshackle baseline strategic posture engines
        aiFaction.allowWarDeclarations = true;
        return this.processStandardPostLockoutAI(aiFaction, targetFaction);
    },

    applyPassiveWeightModifiers(faction) {
        // Enforce a less aggressive playstyle globally by depressing action weight variables
        faction.weights = {
            territorialExpansion: 0.05,  // Depressed allocation index values
            troopDeploymentBorder: 0.10,
            defensiveInfrastructure: 0.55, // Prioritizes resource hoarding and internal building
            resourceHoarding: 0.30
        };
    },

    processStandardPostLockoutAI(faction, target) {
        faction.strategicPosture = "EVALUATING_EXPANSION";
        // Restore operational balance indices to normal parameters
        faction.weights = {
            territorialExpansion: 0.40,
            troopDeploymentBorder: 0.35,
            defensiveInfrastructure: 0.15,
            resourceHoarding: 0.10
        };

        const aggressionRoll = Math.random();
        if (aggressionRoll < faction.weights.territorialExpansion) {
            return { actionAllowed: true, executionCommand: "DECLARE_WAR" };
        }
        
        return { actionAllowed: true, executionCommand: "HOLD_BORDER_POSTURE" };
    }
};