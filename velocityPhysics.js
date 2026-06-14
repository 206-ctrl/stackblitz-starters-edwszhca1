/**
 * Grand Strategy System Architecture - Universal Velocity & Pathfinding Matrix
 */

 export const VelocityPhysics = {
    roadProximityThreshold: 0.15, // Distance in lat/lng degrees to register as "On-Road" (roughly 15km)
  
    /**
     * Phase 4: Position Snapping and Velocity Modulation Updates
     */
    evaluateEntityVelocityField(entity, activeRoads) {
        let isOnRoad = false;
  
        // Verify entity coordinates against every mapped line vector segment array
        for (const path of activeRoads) {
            if (this.isEntityNearPath(entity.coords, path)) {
                isOnRoad = true;
                break;
            }
        }
  
        // Velocity Adjustments Modifiers
        if (isOnRoad) {
            entity.state = "On-Road";
            entity.currentVelocity = entity.baselineVelocity * 5; // Acceleration Multiplier x5
        } else {
            entity.state = "Off-Road";
            entity.currentVelocity = entity.baselineVelocity * 1; // Instant Reversion back to baseline
        }
  
        return isOnRoad;
    },
  
    /**
     * Checks if a given lat/lng coordinate is near any road in the active roads array
     */
    isCoordinateNearRoad(lat, lng, activeRoads) {
        for (const path of activeRoads) {
            if (this.isEntityNearPath([lat, lng], path)) {
                return true;
            }
        }
        return false;
    },
  
    /**
     * Measures structural distance mapping to evaluate line segment proximity thresholds
     */
    isEntityNearPath(entityCoords, path) {
        const [ex, ey] = entityCoords;
  
        for (let i = 0; i < path.length - 1; i++) {
            const [x1, y1] = path[i];
            const [x2, y2] = path[i + 1];
  
            // Calculate distance between entity point and vector line segments
            const A = ex - x1;
            const B = ey - y1;
            const C = x2 - x1;
            const D = y2 - y1;
  
            const dot = A * C + B * D;
            const lenSq = C * C + D * D;
            let param = -1;
  
            if (lenSq !== 0) param = dot / lenSq;
  
            let xx, yy;
  
            if (param < 0) {
                [xx, yy] = [x1, y1];
            } else if (param > 1) {
                [xx, yy] = [x2, y2];
            } else {
                xx = x1 + param * C;
                yy = y1 + param * D;
            }
  
            const dx = ex - xx;
            const dy = ey - yy;
            const dist = Math.sqrt(dx * dx + dy * dy);
  
            if (dist <= this.roadProximityThreshold) {
                return true;
            }
        }
        return false;
    }
  };
  
  // Expose globally for access from other modules
  window.VelocityPhysics = VelocityPhysics;