/**
 * Grand Strategy System Architecture - Core Network Engine
 */

 export const NetworkEngine = {
    activeRoads: [],      // Master array storing arrays of coordinate pairs [[x1, y1], [x2, y2], ...]
    tempDrawingPath: [],  // Temporary curve path tracking active mouse movements
    isDrawing: false,
    startNode: null,
    nodeProximityThreshold: 20, // Pixel radius threshold for snapping and connecting
  
    /**
     * Phase 1: Game Initialization & Starting Infrastructure Rules
     */
    initializeStartingNetwork(nodes) {
        if (!nodes || nodes.length < 2) return;
  
        // 1. Sort nodes based on population metadata (highest to lowest)
        const sortedNodes = [...nodes].sort((a, b) => b.population - a.population);
        
        const firstLargest = sortedNodes[0];
        const secondLargest = sortedNodes[1];
        
        // 2. Identify the node marked with the primary capital state indicator
        const capitalNode = nodes.find(node => node.isCapital === true);
  
        if (!capitalNode) {
            // Fallback connection if no capital exists
            this.activeRoads.push([firstLargest.coords, secondLargest.coords]);
            return;
        }
  
        // 3. Evaluate baseline infrastructure network conditions
        const isCapitalTopTwo = (capitalNode.id === firstLargest.id || capitalNode.id === secondLargest.id);
  
        if (isCapitalTopTwo) {
            // Condition A: Continuous path mapping 1st largest directly to 2nd largest
            this.activeRoads.push([firstLargest.coords, secondLargest.coords]);
            console.log("⚓ Infrastructure Network: Condition A Triggered.");
        } else {
            // Condition B: Triangle connection network mapping paths between top 2 and capital
            this.activeRoads.push([firstLargest.coords, secondLargest.coords]);
            this.activeRoads.push([firstLargest.coords, capitalNode.coords]);
            this.activeRoads.push([secondLargest.coords, capitalNode.coords]);
            console.log("⚓ Infrastructure Network: Condition B Triggered.");
        }
    },
  
    /**
     * Phase 2: Free-Form Mouse Drawing and Manual Construction
     */
    handleMouseDown(mouseX, mouseY, nodes) {
        // Check if cursor coordinates fall within a node's selection boundary
        const targetNode = this.findClosestNode(mouseX, mouseY, nodes);
        
        if (targetNode) {
            this.isDrawing = true;
            this.startNode = targetNode;
            this.tempDrawingPath = [[mouseX, mouseY]];
        }
    },
  
    handleMouseMove(mouseX, mouseY) {
        if (!this.isDrawing) return;
  
        const lastPoint = this.tempDrawingPath[this.tempDrawingPath.length - 1];
        
        // Append unique coordinate points captured to replicate the free-form shape
        if (lastPoint[0] !== mouseX || lastPoint[1] !== mouseY) {
            this.tempDrawingPath.push([mouseX, mouseY]);
        }
    },
  
    handleMouseUp(mouseX, mouseY, nodes) {
        if (!this.isDrawing) return;
        this.isDrawing = false;
  
        const endNode = this.findClosestNode(mouseX, mouseY, nodes);
  
        // Terminate and validate connection. Must land on a valid, different structural node
        if (endNode && endNode.id !== this.startNode.id) {
            // Append terminal node coordinate center to smoothly anchor the track line
            this.tempDrawingPath.push([endNode.coords[0], endNode.coords[1]]);
            
            // Commit accumulated sequence into global active roads array
            this.activeRoads.push([...this.tempDrawingPath]);
            console.log(`🔨 Construction Finalized: Connected ${this.startNode.name} to ${endNode.name}`);
        } else {
            console.log("❌ Construction Aborted: Failed to connect to a valid structural node node.");
        }
  
        // Flush temporary workspace array clean
        this.tempDrawingPath = [];
        this.startNode = null;
    },
  
    findClosestNode(x, y, nodes) {
        let closestNode = null;
        let minDistance = Infinity;
  
        nodes.forEach(node => {
            const dx = node.coords[0] - x;
            const dy = node.coords[1] - y;
            const distance = Math.sqrt(dx * dx + dy * dy);
  
            if (distance < distance && distance <= this.nodeProximityThreshold) {
                minDistance = distance;
                closestNode = node;
            }
        });
  
        return closestNode;
    }
  };