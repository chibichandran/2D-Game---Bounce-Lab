/**
 * AssetManager handles loading external images/JSON and generating
 * procedural fallback textures so the game runs cleanly out of the box.
 */
export class AssetManager {
    constructor() {
        this.images = new Map();
        this.data = new Map();
    }

    /**
     * Load an image by key and URL.
     * @param {string} key
     * @param {string} src
     * @returns {Promise<HTMLImageElement>}
     */
    loadImage(key, src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.images.set(key, img);
                resolve(img);
            };
            img.onerror = (err) => reject(new Error(`Failed to load image: ${src}`, { cause: err }));
            img.src = src;
        });
    }

    /**
     * Generate a reusable offscreen canvas texture (e.g., lab grid background).
     * @param {string} key
     * @param {number} width
     * @param {number} height
     * @param {(ctx: CanvasRenderingContext2D, w: number, h: number) => void} drawFn
     * @returns {HTMLCanvasElement}
     */
    createProceduralTexture(key, width, height, drawFn) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        drawFn(ctx, width, height);
        this.images.set(key, canvas);
        return canvas;
    }

    /**
     * Preload default procedural lab textures.
     */
    initDefaults() {
        this.createProceduralTexture('lab-grid', 64, 64, (ctx, w, h) => {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(w, 0);
            ctx.lineTo(0, 0);
            ctx.lineTo(0, h);
            ctx.stroke();
        });
    }

    get(key) {
        return this.images.get(key) || null;
    }
}
