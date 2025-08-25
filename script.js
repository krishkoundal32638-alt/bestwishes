let highestZ = 1;

class Paper {
    holdingPaper = false;
    prevX = 0;
    prevY = 0;
    currentX = 0;
    currentY = 0;

    constructor(paper) {
        this.paper = paper;
        this.init();
    }

    init() {
        // Mouse events
        this.paper.addEventListener("mousedown", this.startDrag.bind(this));
        document.addEventListener("mousemove", this.onDrag.bind(this));
        document.addEventListener("mouseup", this.endDrag.bind(this));

        // Touch events (for mobile)
        this.paper.addEventListener("touchstart", this.startDrag.bind(this));
        document.addEventListener("touchmove", this.onDrag.bind(this));
        document.addEventListener("touchend", this.endDrag.bind(this));
    }

    getEventCoords(e) {
        if (e.touches && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        } else {
            return { x: e.clientX, y: e.clientY };
        }
    }

    startDrag(e) {
        e.preventDefault();
        let coords = this.getEventCoords(e);
        this.holdingPaper = true;
        this.prevX = coords.x;
        this.prevY = coords.y;
        this.paper.style.zIndex = highestZ++;
    }

    onDrag(e) {
        if (!this.holdingPaper) return;
        let coords = this.getEventCoords(e);
        let dx = coords.x - this.prevX;
        let dy = coords.y - this.prevY;
        this.currentX += dx;
        this.currentY += dy;
        this.paper.style.transform = `translate(${this.currentX}px, ${this.currentY}px)`;
        this.prevX = coords.x;
        this.prevY = coords.y;
    }

    endDrag() {
        this.holdingPaper = false;
    }
}

// Apply to all .paper elements
document.querySelectorAll(".paper").forEach(paper => new Paper(paper));
