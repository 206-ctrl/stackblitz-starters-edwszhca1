/**
 * Grand Strategy Engine - Infrastructure Vector Layer
 */
 export const RoadRenderer = {
    canvas: null,
    ctx: null,
  
    init(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error("Road canvas not found:", canvasId);
            return;
        }
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
  
        // Resize when map moves/renders
        if (window.map) {
            window.map.on('moveend zoomend resize', () => this.resize());
        }
    },
  
    resize() {
        if (!this.canvas || !this.canvas.parentElement) return;
        const width = this.canvas.parentElement.clientWidth;
        const height = this.canvas.parentElement.clientHeight;
  
        if (width > 0 && height > 0) {
            this.canvas.width = width;
            this.canvas.height = height;
        }
    },
  
    clear() {
        if (this.ctx) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
  
    /**
     * Loops through roads maps and draws them using screen pixel coordinates
     */
    render() {
        this.clear();
        if (!this.ctx || !window.map) return;
  
        const activeRoads = window.GameState.activeRoads || [];
        const tempPath = window.GameState.tempDrawingPath || [];
  
        // 1. Render All Committed Permanent Roads
        activeRoads.forEach(path => {
            if (path.length < 2) return;
            this.drawVectorLine(path, "#38bdf8", 4, 8); // Distinct Light Blue UI Highlight Hue with Glow
        });
  
        // 2. Render Active Mouse Drag Curve Path Visuals
        if (window.GameState.isDrawingFieldActive && tempPath.length > 1) {
            this.drawVectorLine(tempPath, "#00ff99", 3, 4); // Matrix Green Drawing Tint
        }
    },
  
    drawVectorLine(points, color, thickness, glow) {
        this.ctx.save();
        this.ctx.beginPath();
  
        // Leaflet LatLng translation utility mapper
        const startPoint = window.map.latLngToContainerPoint(points[0]);
        this.ctx.moveTo(startPoint.x, startPoint.y);
  
        for (let i = 1; i < points.length; i++) {
            const nextPoint = window.map.latLngToContainerPoint(points[i]);
            this.ctx.lineTo(nextPoint.x, nextPoint.y);
        }
  
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = thickness;
        this.ctx.lineCap = "round";
        this.ctx.lineJoin = "round";
  
        // Neon UI glow calculation filter properties
        this.ctx.shadowColor = color;
        this.ctx.shadowBlur = glow;
  
        this.ctx.stroke();
        this.ctx.restore();
    }
  };
  window.RoadRenderer = RoadRenderer;