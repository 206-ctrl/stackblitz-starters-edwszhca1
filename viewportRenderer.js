/**
 * Grand Strategy System Architecture - Viewport Rendering Loop Engine
 */

 export const ViewportRenderer = {
    canvas: null,
    ctx: null,
  
    initRenderer(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
    },
  
    /**
     * Phase 3: Real-Time Viewport Render Loop
     */
    renderFrame(nodes, activeRoads, tempDrawingPath) {
        if (!this.ctx || !this.canvas) return;
  
        // 1. Clear layout background with solid dark hue fill
        this.ctx.fillStyle = "#0b0f19";
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  
        // 2. Render committed roads
        activeRoads.forEach(path => {
            this.drawVectorLine(path, "#00ff55", 3, 8); // Light green-blue highlight with glow
        });
  
        // Render active mouse sketch paths if present
        if (tempDrawingPath && tempDrawingPath.length > 1) {
            this.drawVectorLine(tempDrawingPath, "#00b2ff", 2, 4); // Electric blue tracing hue
        }
  
        // 3. Render node circles and structural metadata labels
        nodes.forEach(node => {
            this.drawNodeMarker(node);
        });
    },
  
    drawVectorLine(points, color, thickness, glowRadius) {
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.moveTo(points[0][0], points[0][1]);
  
        for (let i = 1; i < points.length; i++) {
            this.ctx.lineTo(points[i][0], points[i][1]);
        }
  
        // Line Glow visual effects
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = thickness;
        this.ctx.lineCap = "round";
        this.ctx.lineJoin = "round";
        this.ctx.shadowColor = color;
        this.ctx.shadowBlur = glowRadius;
        
        this.ctx.stroke();
        this.ctx.restore();
    },
  
    drawNodeMarker(node) {
        this.ctx.save();
        
        // Draw spatial circular center target marker
        this.ctx.beginPath();
        this.ctx.arc(node.coords[0], node.coords[1], node.isCapital ? 9 : 6, 0, 2 * Math.PI);
        this.ctx.fillStyle = node.isCapital ? "#ff3355" : "#00ffaa";
        this.ctx.shadowColor = node.isCapital ? "#ff3355" : "#00ffaa";
        this.ctx.shadowBlur = 6;
        this.ctx.fill();
  
        // Project textual metadata vertically above target center point
        this.ctx.shadowBlur = 0;
        this.ctx.fillStyle = "#94a3b8";
        this.ctx.font = "bold 10px monospace";
        this.ctx.textAlign = "center";
        
        const labelText = `${node.name.toUpperCase()} [P: ${(node.population / 1000).toFixed(0)}k]`;
        this.ctx.fillText(labelText, node.coords[0], node.coords[1] - 14);
        
        this.ctx.restore();
    }
  };