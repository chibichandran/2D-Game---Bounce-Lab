/**
 * Level definitions and Chamber renderer/updater.
 */
export const LEVELS = [
    {
        id: 1,
        name: 'Chamber 01 — Kinetic Intro',
        spawn: { x: 64, y: 400 },
        goal: { x: 860, y: 120, width: 44, height: 60 },
        platforms: [
            // Floor & boundaries
            { x: 0, y: 500, width: 960, height: 40, type: 'solid' },
            { x: 0, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 940, y: 0, width: 20, height: 540, type: 'solid' },
            // Stepping platforms
            { x: 180, y: 410, width: 150, height: 22, type: 'solid' },
            { x: 390, y: 340, width: 120, height: 22, type: 'bounce', bounceForce: 780 },
            { x: 580, y: 220, width: 160, height: 22, type: 'solid' },
            { x: 780, y: 180, width: 160, height: 22, type: 'solid' },
        ],
        hazards: [
            { x: 390, y: 486, width: 140, height: 14 },
        ],
        orbs: [
            { x: 255, y: 370, radius: 10, collected: false },
            { x: 450, y: 220, radius: 10, collected: false },
            { x: 660, y: 180, radius: 10, collected: false },
        ],
    },
    {
        id: 2,
        name: 'Chamber 02 — Elastic Resonance',
        spawn: { x: 60, y: 430 },
        goal: { x: 860, y: 90, width: 44, height: 60 },
        platforms: [
            { x: 0, y: 500, width: 960, height: 40, type: 'solid' },
            { x: 0, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 940, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 150, y: 430, width: 100, height: 22, type: 'bounce', bounceForce: 760 },
            { x: 310, y: 290, width: 140, height: 22, type: 'solid' },
            { x: 510, y: 360, width: 110, height: 22, type: 'bounce', bounceForce: 840 },
            { x: 690, y: 180, width: 120, height: 22, type: 'solid' },
            { x: 830, y: 150, width: 110, height: 22, type: 'solid' },
        ],
        hazards: [
            { x: 280, y: 486, width: 180, height: 14 },
            { x: 620, y: 486, width: 180, height: 14 },
        ],
        orbs: [
            { x: 200, y: 310, radius: 10, collected: false },
            { x: 380, y: 250, radius: 10, collected: false },
            { x: 565, y: 210, radius: 10, collected: false },
            { x: 750, y: 140, radius: 10, collected: false },
        ],
    },
];

export class Level {
    constructor(levelIndex = 0) {
        const template = LEVELS[levelIndex % LEVELS.length];
        this.id = template.id;
        this.name = template.name;
        this.spawn = { ...template.spawn };
        this.goal = { ...template.goal };
        this.platforms = template.platforms.map((p) => ({ ...p }));
        this.hazards = template.hazards.map((h) => ({ ...h }));
        this.orbs = template.orbs.map((o) => ({ ...o, collected: false }));
        this.pulseTime = 0;
    }

    get totalOrbs() {
        return this.orbs.length;
    }

    get collectedOrbs() {
        return this.orbs.filter((o) => o.collected).length;
    }

    update(dt) {
        this.pulseTime += dt;
    }

    render(ctx) {
        // Platforms
        for (const p of this.platforms) {
            if (p.type === 'bounce') {
                // High-tech kinetic repulsion pad
                ctx.save();
                ctx.fillStyle = '#0c4a6e';
                ctx.fillRect(p.x, p.y, p.width, p.height);

                const glow = 0.7 + 0.3 * Math.sin(this.pulseTime * 6);
                ctx.shadowColor = '#38bdf8';
                ctx.shadowBlur = 14 * glow;
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(p.x, p.y, p.width, 5);

                // Animated upward energy chevrons
                ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
                ctx.lineWidth = 2;
                const midX = p.x + p.width / 2;
                const offset = (this.pulseTime * 18) % 8;
                ctx.beginPath();
                ctx.moveTo(midX - 10, p.y + 15 - offset * 0.4);
                ctx.lineTo(midX, p.y + 9 - offset * 0.4);
                ctx.lineTo(midX + 10, p.y + 15 - offset * 0.4);
                ctx.stroke();
                ctx.restore();
            } else {
                // Brushed dark-metal lab plating
                const grad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.height);
                grad.addColorStop(0, '#1e293b');
                grad.addColorStop(1, '#0f172a');
                ctx.fillStyle = grad;
                ctx.fillRect(p.x, p.y, p.width, p.height);

                // Top metallic highlight & subtle cyan trim
                ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
                ctx.fillRect(p.x, p.y, p.width, 2);

                ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
                ctx.lineWidth = 1;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
            }
        }

        // Hazards (Plasma Laser Barriers)
        for (const h of this.hazards) {
            ctx.save();
            const flicker = 0.75 + 0.25 * Math.sin(this.pulseTime * 18);
            ctx.shadowColor = '#f43f5e';
            ctx.shadowBlur = 14 * flicker;
            ctx.fillStyle = 'rgba(244, 63, 94, 0.85)';
            ctx.fillRect(h.x, h.y, h.width, h.height);

            // White-hot plasma core line
            ctx.fillStyle = '#ffe4e6';
            ctx.fillRect(h.x, h.y + 3, h.width, 2);
            ctx.restore();
        }

        // Collectible Orbs (Quantum Cores)
        const bob = Math.sin(this.pulseTime * 4) * 3;
        for (const orb of this.orbs) {
            if (orb.collected) continue;
            ctx.save();
            const y = orb.y + bob;
            ctx.shadowColor = '#a855f7';
            ctx.shadowBlur = 16;

            // Outer purple/cyan halo
            ctx.beginPath();
            ctx.arc(orb.x, y, orb.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#a855f7';
            ctx.fill();

            // Inner bright core
            ctx.beginPath();
            ctx.arc(orb.x, y, orb.radius * 0.5, 0, Math.PI * 2);
            ctx.fillStyle = '#e0f2fe';
            ctx.fill();
            ctx.restore();
        }

        // Goal Portal (Dimensional Teleporter)
        const g = this.goal;
        const glow = 0.6 + 0.4 * Math.sin(this.pulseTime * 3);
        ctx.save();
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 18 * glow;

        const portalGrad = ctx.createLinearGradient(g.x, g.y, g.x, g.y + g.height);
        portalGrad.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
        portalGrad.addColorStop(0.5, 'rgba(52, 211, 153, 0.45)');
        portalGrad.addColorStop(1, 'rgba(168, 85, 247, 0.35)');

        ctx.fillStyle = portalGrad;
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.5;
        ctx.fillRect(g.x, g.y, g.width, g.height);
        ctx.strokeRect(g.x, g.y, g.width, g.height);
        ctx.restore();
    }
}
