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
                ctx.fillStyle = '#0ea5e9';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(p.x, p.y, p.width, 6);
            } else {
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.strokeStyle = '#334155';
                ctx.lineWidth = 2;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
            }
        }

        // Hazards
        ctx.fillStyle = '#ef4444';
        for (const h of this.hazards) {
            ctx.fillRect(h.x, h.y, h.width, h.height);
            // Hazard glow strip
            ctx.fillStyle = '#fca5a5';
            ctx.fillRect(h.x, h.y, h.width, 3);
            ctx.fillStyle = '#ef4444';
        }

        // Collectible Orbs
        const bob = Math.sin(this.pulseTime * 4) * 3;
        for (const orb of this.orbs) {
            if (orb.collected) continue;
            ctx.save();
            ctx.beginPath();
            ctx.arc(orb.x, orb.y + bob, orb.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#fbbf24';
            ctx.shadowColor = '#fbbf24';
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.restore();
        }

        // Goal Portal
        const g = this.goal;
        const glow = 0.6 + 0.4 * Math.sin(this.pulseTime * 3);
        ctx.save();
        ctx.fillStyle = `rgba(52, 211, 153, ${0.25 * glow + 0.15})`;
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 3;
        ctx.fillRect(g.x, g.y, g.width, g.height);
        ctx.strokeRect(g.x, g.y, g.width, g.height);
        ctx.restore();
    }
}
