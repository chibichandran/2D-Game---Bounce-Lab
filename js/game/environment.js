/**
 * LabEnvironment renders a multi-layered futuristic sci-fi laboratory
 * with parallax depth, energy chambers, animated pipes, volumetric
 * lighting, and floating plasma particles.
 */
export class LabEnvironment {
    constructor(width = 960, height = 540) {
        this.width = width;
        this.height = height;
        this.time = 0;
        this.theme = 'training';
        this._backdropCache = new Map();

        // Ambient floating particles
        this.particles = Array.from({ length: 42 }, () => this._createParticle());

        // Energy chambers in the mid-ground
        this.chambers = [
            { x: 160, y: 120, w: 90, h: 260, color: '#38bdf8', phase: 0.0 },
            { x: 480, y: 90, w: 110, h: 290, color: '#a855f7', phase: 2.1 },
            { x: 800, y: 130, w: 85, h: 250, color: '#38bdf8', phase: 4.2 },
        ];

        // Volumetric ceiling light beams
        this.beams = [
            { x: 205, width: 120, color: '56, 189, 248', phase: 0 },
            { x: 535, width: 150, color: '168, 85, 247', phase: 1.8 },
            { x: 842, width: 110, color: '56, 189, 248', phase: 3.4 },
        ];
    }

    _createParticle() {
        const isPurple = Math.random() > 0.55;
        return {
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            radius: 1 + Math.random() * 2.2,
            vx: (Math.random() - 0.5) * 14,
            vy: -8 - Math.random() * 18,
            alpha: 0.2 + Math.random() * 0.6,
            phase: Math.random() * Math.PI * 2,
            color: isPurple ? '192, 132, 252' : '56, 189, 248',
        };
    }

    update(dt) {
        this.time += dt;

        for (const p of this.particles) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.phase += dt * 2.5;

            if (p.y < -10) {
                p.y = this.height + 10;
                p.x = Math.random() * this.width;
            }
            if (p.x < -10) p.x = this.width + 10;
            if (p.x > this.width + 10) p.x = -10;
        }
    }

    /**
     * Render all parallax layers.
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} cameraX - Horizontal offset for parallax (e.g. player.x * 0.25)
     */
    render(ctx, cameraX = 0) {
        this._renderBackdrop(ctx);
        this._renderFarStructures(ctx, cameraX * 0.15);
        this._renderEnergyChambers(ctx, cameraX * 0.3);
        this._renderEnergyPipes(ctx, cameraX * 0.45);
        this._renderLightBeams(ctx, cameraX * 0.3);
        this._renderParticles(ctx);
        this._renderVignette(ctx);
    }

    setTheme(theme) {
        this.theme = theme || 'training';
    }

    _renderBackdrop(ctx) {
        let cached = this._backdropCache.get(this.theme);
        if (!cached) {
            cached = document.createElement('canvas');
            cached.width = this.width;
            cached.height = this.height;
            const bctx = cached.getContext('2d');

            const grad = bctx.createLinearGradient(0, 0, 0, this.height);
            if (this.theme === 'reactor') {
                grad.addColorStop(0, '#03040b');
                grad.addColorStop(0.55, '#090a1a');
                grad.addColorStop(1, '#140c29');
            } else {
                grad.addColorStop(0, '#050814');
                grad.addColorStop(0.55, '#0b1224');
                grad.addColorStop(1, '#111833');
            }
            bctx.fillStyle = grad;
            bctx.fillRect(0, 0, this.width, this.height);

            const cyanGlow = bctx.createRadialGradient(220, 220, 20, 220, 220, 320);
            cyanGlow.addColorStop(0, 'rgba(56, 189, 248, 0.10)');
            cyanGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
            bctx.fillStyle = cyanGlow;
            bctx.fillRect(0, 0, this.width, this.height);

            const purpleGlow = bctx.createRadialGradient(700, 180, 20, 700, 180, 340);
            purpleGlow.addColorStop(0, 'rgba(168, 85, 247, 0.10)');
            purpleGlow.addColorStop(1, 'rgba(168, 85, 247, 0)');
            bctx.fillStyle = purpleGlow;
            bctx.fillRect(0, 0, this.width, this.height);

            bctx.strokeStyle = 'rgba(56, 189, 248, 0.04)';
            bctx.lineWidth = 1;
            const step = 48;
            bctx.beginPath();
            for (let x = 0; x <= this.width; x += step) {
                bctx.moveTo(x, 0);
                bctx.lineTo(x, this.height);
            }
            for (let y = 0; y <= this.height; y += step) {
                bctx.moveTo(0, y);
                bctx.lineTo(this.width, y);
            }
            bctx.stroke();

            this._backdropCache.set(this.theme, cached);
        }
        ctx.drawImage(cached, 0, 0);
    }

    _renderFarStructures(ctx, offset) {
        ctx.save();
        ctx.fillStyle = '#090e1c';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
        ctx.lineWidth = 1;

        const pillars = [70, 290, 620, 880];
        for (const px of pillars) {
            const x = px - offset;
            ctx.fillRect(x, 0, 54, this.height);
            ctx.strokeRect(x, 0, 54, this.height);

            // Structural cross-braces
            ctx.beginPath();
            for (let y = 40; y < this.height; y += 90) {
                ctx.moveTo(x, y);
                ctx.lineTo(x + 54, y + 45);
                ctx.moveTo(x + 54, y);
                ctx.lineTo(x, y + 45);
            }
            ctx.stroke();
        }
        ctx.restore();
    }

    _renderEnergyChambers(ctx, offset) {
        for (const c of this.chambers) {
            const x = c.x - offset;
            const pulse = 0.55 + 0.45 * Math.sin(this.time * 2.2 + c.phase);

            ctx.save();
            // Metallic top & bottom caps
            ctx.fillStyle = '#162038';
            ctx.fillRect(x - 6, c.y - 14, c.w + 12, 16);
            ctx.fillRect(x - 6, c.y + c.h - 2, c.w + 12, 16);

            // Glass containment tube
            ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
            ctx.lineWidth = 2;
            ctx.fillRect(x, c.y, c.w, c.h);
            ctx.strokeRect(x, c.y, c.w, c.h);

            // Inner glowing plasma core
            const coreGrad = ctx.createLinearGradient(x, c.y, x + c.w, c.y);
            coreGrad.addColorStop(0, 'rgba(0,0,0,0)');
            coreGrad.addColorStop(0.5, c.color);
            coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = 0.22 * pulse;
            ctx.fillStyle = coreGrad;
            ctx.fillRect(x + 10, c.y + 8, c.w - 20, c.h - 16);

            // Rising energy rings inside chamber
            ctx.globalAlpha = 0.4 * pulse;
            ctx.strokeStyle = c.color;
            ctx.lineWidth = 1.5;
            const ringY = c.y + c.h - ((this.time * 35 + c.phase * 40) % (c.h - 20)) - 10;
            ctx.beginPath();
            ctx.ellipse(x + c.w / 2, ringY, c.w * 0.3, 6, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();
        }
    }

    _renderEnergyPipes(ctx, offset) {
        ctx.save();
        const pipeY1 = 56;
        const pipeY2 = 448;

        // Horizontal conduits
        for (const py of [pipeY1, pipeY2]) {
            ctx.fillStyle = '#131c31';
            ctx.fillRect(0, py, this.width, 10);
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
            ctx.lineWidth = 1;
            ctx.strokeRect(0, py, this.width, 10);

            // Animated energy pulse traveling along the pipe
            const pulseX = ((this.time * 160 + (py === pipeY1 ? 0 : 400)) % (this.width + 160)) - 80;
            const grad = ctx.createLinearGradient(pulseX - 60, py, pulseX + 60, py);
            grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
            grad.addColorStop(0.5, py === pipeY1 ? 'rgba(56, 189, 248, 0.75)' : 'rgba(168, 85, 247, 0.75)');
            grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = grad;
            ctx.fillRect(pulseX - 60, py + 2, 120, 6);
        }

        // Pipe joints
        ctx.fillStyle = '#1e293b';
        for (let x = 80 - (offset % 160); x < this.width; x += 160) {
            ctx.fillRect(x, pipeY1 - 3, 14, 16);
            ctx.fillRect(x, pipeY2 - 3, 14, 16);
        }
        ctx.restore();
    }

    _renderLightBeams(ctx, offset) {
        ctx.save();
        for (const b of this.beams) {
            const x = b.x - offset;
            const flicker = 0.75 + 0.25 * Math.sin(this.time * 1.8 + b.phase);
            const grad = ctx.createLinearGradient(x, 0, x, this.height * 0.85);
            grad.addColorStop(0, `rgba(${b.color}, ${0.14 * flicker})`);
            grad.addColorStop(1, `rgba(${b.color}, 0)`);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(x - b.width * 0.25, 0);
            ctx.lineTo(x + b.width * 0.25, 0);
            ctx.lineTo(x + b.width * 0.75, this.height * 0.85);
            ctx.lineTo(x - b.width * 0.75, this.height * 0.85);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    _renderParticles(ctx) {
        ctx.save();
        for (const p of this.particles) {
            const alpha = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
            ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    _renderVignette(ctx) {
        const grad = ctx.createRadialGradient(
            this.width / 2,
            this.height / 2,
            this.width * 0.3,
            this.width / 2,
            this.height / 2,
            this.width * 0.7
        );
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(1, 'rgba(3, 6, 14, 0.55)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.width, this.height);
    }
}
