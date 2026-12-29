/**
 * Level definitions and Chamber renderer/updater.
 */
export const LEVELS = [
    {
        id: 1,
        name: 'Chamber 01 — Laboratory Training',
        spawn: { x: 56, y: 440 },
        goal: { x: 875, y: 90, width: 44, height: 60 },
        platforms: [
            // Floor & boundaries
            { x: 0, y: 500, width: 960, height: 40, type: 'solid' },
            { x: 0, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 940, y: 0, width: 20, height: 540, type: 'solid' },
            // Zone 1: Basic jump
            { x: 150, y: 430, width: 130, height: 22, type: 'solid' },
            // Zone 2: Standard spring pad -> floating platform
            { x: 330, y: 370, width: 110, height: 22, type: 'spring', bounceForce: 740 },
            { x: 470, y: 240, width: 120, height: 22, type: 'floating' },
            // Zone 3: Stronger trampoline -> elevated goal platform
            { x: 630, y: 350, width: 110, height: 22, type: 'trampoline', bounceForce: 940 },
            { x: 770, y: 150, width: 170, height: 22, type: 'solid' },
        ],
        hazards: [
            { x: 380, y: 486, width: 120, height: 14 },
        ],
        orbs: [
            { x: 215, y: 390, radius: 10, collected: false },
            { x: 530, y: 200, radius: 10, collected: false },
            { x: 805, y: 110, radius: 10, collected: false },
        ],
        checkpoints: [
            { x: 515, y: 204, width: 24, height: 36, activated: false },
        ],
        hints: [
            { x: 110, y: 375, text: 'A / D to Move • SPACE to Jump' },
            { x: 385, y: 325, text: 'SPRING PAD: Standard Boost' },
            { x: 685, y: 305, text: 'TRAMPOLINE: High Launch' },
            { x: 865, y: 72, text: 'EXIT PORTAL' },
        ],
    },
    {
        id: 2,
        name: 'Chamber 02 — Energy Reactor',
        theme: 'reactor',
        spawn: { x: 50, y: 440 },
        goal: { x: 875, y: 90, width: 44, height: 60 },
        platforms: [
            { x: 0, y: 500, width: 960, height: 40, type: 'solid' },
            { x: 0, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 940, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 130, y: 430, width: 100, height: 22, type: 'trampoline', bounceForce: 960 },
            { x: 270, y: 270, width: 110, height: 20, type: 'moving', axis: 'x', range: 55, speed: 1.8 },
            { x: 420, y: 230, width: 65, height: 14, type: 'narrow' },
            { x: 500, y: 410, width: 100, height: 22, type: 'hyper', bounceForce: 1120 },
            { x: 610, y: 185, width: 95, height: 18, type: 'disappearing', cycle: 3.4, offset: 0 },
            { x: 720, y: 220, width: 100, height: 22, type: 'launcher', dir: 1, bounceForce: 620, launchVx: 440 },
            { x: 840, y: 150, width: 100, height: 20, type: 'energy' },
        ],
        hazards: [
            { x: 240, y: 486, width: 200, height: 14 },
            { x: 610, y: 486, width: 220, height: 14 },
            // Moving laser barrier
            { x: 350, y: 150, width: 14, height: 68, type: 'moving_laser', axis: 'y', range: 45, speed: 2.2 },
            // Pulsing electrical energy field
            { x: 545, y: 310, width: 46, height: 70, type: 'electric_field', cycle: 3.2, offset: 0 },
            // Rotating plasma obstacle
            { cx: 775, cy: 130, radius: 34, speed: 2.4, type: 'spinner' },
        ],
        orbs: [
            { x: 180, y: 300, radius: 10, collected: false },
            { x: 325, y: 230, radius: 10, collected: false },
            { x: 452, y: 190, radius: 10, collected: false },
            { x: 550, y: 230, radius: 10, collected: false },
            { x: 880, y: 110, radius: 10, collected: false },
        ],
        checkpoints: [
            { x: 645, y: 149, width: 24, height: 36, activated: false },
        ],
        hints: [],
    },
    {
        id: 3,
        name: 'Chamber 03 — Quantum Gauntlet',
        theme: 'reactor',
        spawn: { x: 45, y: 440 },
        goal: { x: 880, y: 90, width: 44, height: 60 },
        platforms: [
            { x: 0, y: 500, width: 960, height: 40, type: 'solid' },
            { x: 0, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 940, y: 0, width: 20, height: 540, type: 'solid' },
            { x: 110, y: 430, width: 90, height: 22, type: 'spring', bounceForce: 760 },
            { x: 225, y: 310, width: 60, height: 14, type: 'narrow' },
            { x: 350, y: 350, width: 100, height: 22, type: 'launcher', dir: 1, bounceForce: 640, launchVx: 440 },
            { x: 520, y: 240, width: 95, height: 20, type: 'moving', axis: 'y', range: 45, speed: 1.8 },
            { x: 640, y: 410, width: 95, height: 22, type: 'hyper', bounceForce: 1120 },
            { x: 740, y: 170, width: 90, height: 18, type: 'disappearing', cycle: 3.2, offset: 0 },
            { x: 855, y: 150, width: 85, height: 20, type: 'energy' },
        ],
        hazards: [
            { x: 210, y: 486, width: 260, height: 14 },
            { x: 520, y: 486, width: 320, height: 14 },
            { x: 310, y: 220, width: 14, height: 65, type: 'moving_laser', axis: 'y', range: 40, speed: 2.4 },
            { x: 665, y: 255, width: 44, height: 68, type: 'electric_field', cycle: 3.0, offset: 0.5 },
            { cx: 830, cy: 115, radius: 30, speed: 2.6, type: 'spinner' },
        ],
        orbs: [
            { x: 155, y: 320, radius: 10, collected: false },
            { x: 255, y: 270, radius: 10, collected: false },
            { x: 445, y: 230, radius: 10, collected: false },
            { x: 567, y: 165, radius: 10, collected: false },
            { x: 785, y: 130, radius: 10, collected: false },
        ],
        checkpoints: [
            { x: 555, y: 204, width: 24, height: 36, activated: false },
        ],
        hints: [],
    },
];

export class Level {
    constructor(levelIndex = 0) {
        const template = LEVELS[levelIndex % LEVELS.length];
        this.id = template.id;
        this.name = template.name;
        this.spawn = { ...template.spawn };
        this.goal = { ...template.goal };
        this.platforms = template.platforms.map((p) => ({
            ...p,
            baseX: p.x,
            baseY: p.y,
            dx: 0,
            dy: 0,
            active: true,
            opacity: 1,
            compress: 0,
        }));
        this.hazards = template.hazards.map((h) => ({
            ...h,
            baseX: h.x,
            baseY: h.y,
            active: true,
            warning: false,
            angle: 0,
        }));
        this.orbs = template.orbs.map((o) => ({ ...o, collected: false }));
        this.checkpoints = (template.checkpoints || []).map((c) => ({ ...c, activated: false }));
        this.hints = template.hints || [];
        this.bounceParticles = [];
        this.floatingTexts = [];
        this.pulseTime = 0;
    }

    get totalOrbs() {
        return this.orbs.length;
    }

    get collectedOrbs() {
        return this.orbs.filter((o) => o.collected).length;
    }

    triggerBounce(surface, impactX) {
        if (!surface) return;
        surface.compress = 1;
        const color =
            surface.type === 'trampoline' ? '#c084fc' :
            surface.type === 'hyper' ? '#e0f2fe' :
            surface.type === 'launcher' ? '#fbbf24' : '#38bdf8';

        for (let i = 0; i < 14; i++) {
            this.bounceParticles.push({
                x: impactX + (Math.random() - 0.5) * 24,
                y: surface.y,
                vx: (Math.random() - 0.5) * 200,
                vy: -60 - Math.random() * 180,
                life: 0.3 + Math.random() * 0.25,
                maxLife: 0.55,
                radius: 2 + Math.random() * 3,
                color,
            });
        }
    }

    collectCrystal(orb) {
        if (orb.collected) return false;
        orb.collected = true;

        for (let i = 0; i < 14; i++) {
            this.bounceParticles.push({
                x: orb.x,
                y: orb.y,
                vx: (Math.random() - 0.5) * 220,
                vy: (Math.random() - 0.5) * 220,
                life: 0.35 + Math.random() * 0.2,
                maxLife: 0.55,
                radius: 2 + Math.random() * 2.5,
                color: i % 2 === 0 ? '#38bdf8' : '#c084fc',
            });
        }

        this.floatingTexts.push({
            x: orb.x,
            y: orb.y - 10,
            text: '+100',
            life: 0.75,
            maxLife: 0.75,
        });

        return true;
    }

    update(dt) {
        this.pulseTime += dt;
        for (const h of this.hazards) {
            if (h.type === 'moving_laser') {
                const offset = Math.sin(this.pulseTime * (h.speed || 2)) * (h.range || 40);
                if (h.axis === 'x') h.x = h.baseX + offset;
                else h.y = h.baseY + offset;
            } else if (h.type === 'electric_field') {
                const cycle = h.cycle || 3.2;
                const t = (this.pulseTime + (h.offset || 0)) % cycle;
                if (t < cycle * 0.45) {
                    h.active = true;
                    h.warning = false;
                } else if (t < cycle * 0.7) {
                    h.active = false;
                    h.warning = true; // Charging warning
                } else {
                    h.active = false;
                    h.warning = false;
                }
            } else if (h.type === 'spinner') {
                h.angle = this.pulseTime * (h.speed || 2.2);
            }
        }
            const prevX = p.x;
            const prevY = p.y;

            if (p.compress > 0) {
                p.compress = Math.max(0, p.compress - dt * 5.5);
            }

            if (p.type === 'floating') {
                p.y = p.baseY + Math.sin(this.pulseTime * 2.2 + p.baseX * 0.02) * 5;
            } else if (p.type === 'moving') {
                const offset = Math.sin(this.pulseTime * (p.speed || 1.5)) * (p.range || 60);
                if (p.axis === 'y') {
                    p.y = p.baseY + offset;
                } else if (p.type === 'floating') {
                // Anti-gravity floating platform
                ctx.save();
                ctx.fillStyle = '#162032';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(p.x, p.y, p.width, 3);
                // Under-thruster glow
                ctx.shadowColor = '#38bdf8';
                ctx.shadowBlur = 10;
                ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
                ctx.fillRect(p.x + 14, p.y + p.height, 18, 4);
                ctx.fillRect(p.x + p.width - 32, p.y + p.height, 18, 4);
                ctx.restore();
            } else if (p.type === 'moving') {
                // Motorized moving platform
                ctx.save();
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#a855f7';
                ctx.fillRect(p.x, p.y, p.width, 3);
                ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                // Core indicator LED
                ctx.fillStyle = '#e879f9';
                ctx.beginPath();
                ctx.arc(p.x + p.width / 2, p.y + p.height / 2 + 1, 3, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            } else if (p.type === 'disappearing') {
                // Holographic phase-shifting platform
                ctx.save();
                ctx.globalAlpha = p.opacity;
                ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2;
                ctx.setLineDash([6, 4]);
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                ctx.restore();
            } else if (p.type === 'narrow') {
                // Precision narrow metallic beam
                ctx.save();
                ctx.fillStyle = '#334155';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#fbbf24';
                ctx.fillRect(p.x, p.y, p.width, 2);
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 1;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                ctx.restore();
            } else if (p.type === 'energy') {
                // Translucent energy force-field platform
                ctx.save();
                const pulse = 0.7 + 0.3 * Math.sin(this.pulseTime * 5);
                ctx.shadowColor = '#a855f7';
                ctx.shadowBlur = 14 * pulse;
                ctx.fillStyle = 'rgba(168, 85, 247, 0.35)';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#e879f9';
                ctx.fillRect(p.x, p.y, p.width, 3);
                ctx.fillRect(p.x, p.y + p.height - 2, p.width, 2);
                ctx.restore();
            } else {
                    p.x = p.baseX + offset;
                }
            } else if (p.type === 'disappearing') {
                const cycle = p.cycle || 3.6;
                const t = (this.pulseTime + (p.offset || 0)) % cycle;
                if (t < cycle * 0.55) {
                    p.active = true;
                    p.opacity = 1;
                } else if (t < cycle * 0.72) {
                    // Warning blink before disappearing
                    p.active = true;
                    p.opacity = Math.sin(this.pulseTime * 28) > 0 ? 0.9 : 0.3;
                } else if (p.type === 'floating') {
                // Anti-gravity floating platform
                ctx.save();
                ctx.fillStyle = '#162032';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(p.x, p.y, p.width, 3);
                // Under-thruster glow
                ctx.shadowColor = '#38bdf8';
                ctx.shadowBlur = 10;
                ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
                ctx.fillRect(p.x + 14, p.y + p.height, 18, 4);
                ctx.fillRect(p.x + p.width - 32, p.y + p.height, 18, 4);
                ctx.restore();
            } else if (p.type === 'moving') {
                // Motorized moving platform
                ctx.save();
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#a855f7';
                ctx.fillRect(p.x, p.y, p.width, 3);
                ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                // Core indicator LED
                ctx.fillStyle = '#e879f9';
                ctx.beginPath();
                ctx.arc(p.x + p.width / 2, p.y + p.height / 2 + 1, 3, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            } else if (p.type === 'disappearing') {
                // Holographic phase-shifting platform
                ctx.save();
                ctx.globalAlpha = p.opacity;
                ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2;
                ctx.setLineDash([6, 4]);
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                ctx.restore();
            } else if (p.type === 'narrow') {
                // Precision narrow metallic beam
                ctx.save();
                ctx.fillStyle = '#334155';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#fbbf24';
                ctx.fillRect(p.x, p.y, p.width, 2);
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 1;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                ctx.restore();
            } else if (p.type === 'energy') {
                // Translucent energy force-field platform
                ctx.save();
                const pulse = 0.7 + 0.3 * Math.sin(this.pulseTime * 5);
                ctx.shadowColor = '#a855f7';
                ctx.shadowBlur = 14 * pulse;
                ctx.fillStyle = 'rgba(168, 85, 247, 0.35)';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#e879f9';
                ctx.fillRect(p.x, p.y, p.width, 3);
                ctx.fillRect(p.x, p.y + p.height - 2, p.width, 2);
                ctx.restore();
            } else {
                    p.active = false;
                    p.opacity = 0.14;
                }
            }

            p.dx = p.x - prevX;
            p.dy = p.y - prevY;
        }
        for (let i = this.bounceParticles.length - 1; i >= 0; i--) {
            const bp = this.bounceParticles[i];
            bp.x += bp.vx * dt;
            bp.y += bp.vy * dt;
            bp.vy += 420 * dt;
            bp.life -= dt;
            if (bp.life <= 0) this.bounceParticles.splice(i, 1);
        }
        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
            const ft = this.floatingTexts[i];
            ft.y -= 38 * dt;
            ft.life -= dt;
            if (ft.life <= 0) this.floatingTexts.splice(i, 1);
        }
    }

    render(ctx) {
        // Platforms & Bounce Surfaces
        for (const h of this.hazards) {
            if (h.type === 'moving_laser') {
                const offset = Math.sin(this.pulseTime * (h.speed || 2)) * (h.range || 40);
                if (h.axis === 'x') h.x = h.baseX + offset;
                else h.y = h.baseY + offset;
            } else if (h.type === 'electric_field') {
                const cycle = h.cycle || 3.2;
                const t = (this.pulseTime + (h.offset || 0)) % cycle;
                if (t < cycle * 0.45) {
                    h.active = true;
                    h.warning = false;
                } else if (t < cycle * 0.7) {
                    h.active = false;
                    h.warning = true; // Charging warning
                } else {
                    h.active = false;
                    h.warning = false;
                }
            } else if (h.type === 'spinner') {
                h.angle = this.pulseTime * (h.speed || 2.2);
            }
        }
            const compOffset = (p.compress || 0) * 6;
            const py = p.y + compOffset;
            const ph = Math.max(8, p.height - compOffset);

            if (p.type === 'spring' || p.type === 'bounce') {
                // Standard Spring Pad (Cyan)
                ctx.save();
                ctx.fillStyle = '#0c4a6e';
                ctx.fillRect(p.x, py, p.width, ph);

                const glow = 0.7 + 0.3 * Math.sin(this.pulseTime * 6);
                ctx.shadowColor = '#38bdf8';
                ctx.shadowBlur = 14 * glow;
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(p.x, py, p.width, 5);

                ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
                ctx.lineWidth = 2;
                const midX = p.x + p.width / 2;
                const offset = (this.pulseTime * 18) % 8;
                ctx.beginPath();
                ctx.moveTo(midX - 10, py + 14 - offset * 0.4);
                ctx.lineTo(midX, py + 8 - offset * 0.4);
                ctx.lineTo(midX + 10, py + 14 - offset * 0.4);
                ctx.stroke();
                ctx.restore();
            } else if (p.type === 'trampoline') {
                // Powerful Trampoline (Purple/Magenta)
                ctx.save();
                ctx.fillStyle = '#3b0764';
                ctx.fillRect(p.x, py, p.width, ph);

                const glow = 0.75 + 0.25 * Math.sin(this.pulseTime * 7);
                ctx.shadowColor = '#c084fc';
                ctx.shadowBlur = 18 * glow;
                ctx.fillStyle = '#c084fc';
                ctx.fillRect(p.x, py, p.width, 6);

                ctx.strokeStyle = '#f3e8ff';
                ctx.lineWidth = 2;
                const midX = p.x + p.width / 2;
                ctx.beginPath();
                ctx.moveTo(midX - 14, py + 15);
                ctx.lineTo(midX, py + 8);
                ctx.lineTo(midX + 14, py + 15);
                ctx.stroke();
                ctx.restore();
            } else if (p.type === 'launcher') {
                // Directional Launcher (Amber/Gold)
                const dir = p.dir || 1;
                ctx.save();
                ctx.fillStyle = '#451a03';
                ctx.fillRect(p.x, py, p.width, ph);

                ctx.shadowColor = '#fbbf24';
                ctx.shadowBlur = 16;
                ctx.fillStyle = '#fbbf24';
                ctx.fillRect(p.x, py, p.width, 5);

                // Animated directional chevrons
                ctx.strokeStyle = '#fef3c7';
                ctx.lineWidth = 2;
                const shift = ((this.pulseTime * 40) % 24) * dir;
                for (let i = -1; i <= 1; i++) {
                    const cx = p.x + p.width / 2 + i * 22 + shift * 0.3;
                    ctx.beginPath();
                    ctx.moveTo(cx - 5 * dir, py + 9);
                    ctx.lineTo(cx + 5 * dir, py + 13);
                    ctx.lineTo(cx - 5 * dir, py + 17);
                    ctx.stroke();
                }
                ctx.restore();
            } else if (p.type === 'hyper') {
                // High-Energy Bounce Platform (Electric Cyan/White)
                ctx.save();
                ctx.fillStyle = '#083344';
                ctx.fillRect(p.x, py, p.width, ph);

                const pulse = 0.8 + 0.2 * Math.sin(this.pulseTime * 14);
                ctx.shadowColor = '#22d3ee';
                ctx.shadowBlur = 24 * pulse;
                ctx.fillStyle = '#e0f2fe';
                ctx.fillRect(p.x, py, p.width, 6);

                ctx.strokeStyle = '#22d3ee';
                ctx.lineWidth = 2;
                ctx.strokeRect(p.x + 2, py + 2, p.width - 4, ph - 4);
                ctx.restore();
            } else if (p.type === 'floating') {
                // Anti-gravity floating platform
                ctx.save();
                ctx.fillStyle = '#162032';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(p.x, p.y, p.width, 3);
                // Under-thruster glow
                ctx.shadowColor = '#38bdf8';
                ctx.shadowBlur = 10;
                ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
                ctx.fillRect(p.x + 14, p.y + p.height, 18, 4);
                ctx.fillRect(p.x + p.width - 32, p.y + p.height, 18, 4);
                ctx.restore();
            } else if (p.type === 'moving') {
                // Motorized moving platform
                ctx.save();
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#a855f7';
                ctx.fillRect(p.x, p.y, p.width, 3);
                ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                // Core indicator LED
                ctx.fillStyle = '#e879f9';
                ctx.beginPath();
                ctx.arc(p.x + p.width / 2, p.y + p.height / 2 + 1, 3, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            } else if (p.type === 'disappearing') {
                // Holographic phase-shifting platform
                ctx.save();
                ctx.globalAlpha = p.opacity;
                ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2;
                ctx.setLineDash([6, 4]);
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                ctx.restore();
            } else if (p.type === 'narrow') {
                // Precision narrow metallic beam
                ctx.save();
                ctx.fillStyle = '#334155';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#fbbf24';
                ctx.fillRect(p.x, p.y, p.width, 2);
                ctx.strokeStyle = '#0f172a';
                ctx.lineWidth = 1;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
                ctx.restore();
            } else if (p.type === 'energy') {
                // Translucent energy force-field platform
                ctx.save();
                const pulse = 0.7 + 0.3 * Math.sin(this.pulseTime * 5);
                ctx.shadowColor = '#a855f7';
                ctx.shadowBlur = 14 * pulse;
                ctx.fillStyle = 'rgba(168, 85, 247, 0.35)';
                ctx.fillRect(p.x, p.y, p.width, p.height);
                ctx.fillStyle = '#e879f9';
                ctx.fillRect(p.x, p.y, p.width, 3);
                ctx.fillRect(p.x, p.y + p.height - 2, p.width, 2);
                ctx.restore();
            } else {
                // Brushed dark-metal lab plating
                const grad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.height);
                grad.addColorStop(0, '#1e293b');
                grad.addColorStop(1, '#0f172a');
                ctx.fillStyle = grad;
                ctx.fillRect(p.x, p.y, p.width, p.height);

                ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
                ctx.fillRect(p.x, p.y, p.width, 2);

                ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
                ctx.lineWidth = 1;
                ctx.strokeRect(p.x, p.y, p.width, p.height);
            }
        }

        // Bounce Impact Particles
        for (const bp of this.bounceParticles) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, bp.life / bp.maxLife);
            ctx.fillStyle = bp.color;
            ctx.shadowColor = bp.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(bp.x, bp.y, bp.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Hazards (Plasma Lasers, Electric Fields & Spinners)
        for (const h of this.hazards) {
            ctx.save();
            if (h.type === 'spinner') {
                const cos = Math.cos(h.angle);
                const sin = Math.sin(h.angle);
                const r = h.radius || 34;
                ctx.shadowColor = '#f43f5e';
                ctx.shadowBlur = 14;
                ctx.strokeStyle = '#f43f5e';
                ctx.lineWidth = 6;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(h.cx - cos * r, h.cy - sin * r);
                ctx.lineTo(h.cx + cos * r, h.cy + sin * r);
                ctx.stroke();

                ctx.strokeStyle = '#ffe4e6';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Central hub
                ctx.fillStyle = '#1e293b';
                ctx.beginPath();
                ctx.arc(h.cx, h.cy, 7, 0, Math.PI * 2);
                ctx.fill();
            } else if (h.type === 'electric_field') {
                if (h.active) {
                    ctx.shadowColor = '#38bdf8';
                    ctx.shadowBlur = 18;
                    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
                    ctx.fillRect(h.x, h.y, h.width, h.height);
                    ctx.strokeStyle = '#e0f2fe';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    const midX = h.x + h.width / 2;
                    ctx.moveTo(midX, h.y);
                    ctx.lineTo(midX + (Math.random() - 0.5) * 16, h.y + h.height * 0.35);
                    ctx.lineTo(midX + (Math.random() - 0.5) * 16, h.y + h.height * 0.7);
                    ctx.lineTo(midX, h.y + h.height);
                    ctx.stroke();
                } else if (h.warning) {
                    const blink = Math.sin(this.pulseTime * 26) > 0 ? 0.5 : 0.15;
                    ctx.strokeStyle = `rgba(251, 191, 36, ${blink})`;
                    ctx.lineWidth = 2;
                    ctx.setLineDash([4, 4]);
                    ctx.strokeRect(h.x, h.y, h.width, h.height);
                }
            } else {
                const flicker = 0.75 + 0.25 * Math.sin(this.pulseTime * 18);
                ctx.shadowColor = '#f43f5e';
                ctx.shadowBlur = 14 * flicker;
                ctx.fillStyle = 'rgba(244, 63, 94, 0.85)';
                ctx.fillRect(h.x, h.y, h.width, h.height);

                ctx.fillStyle = '#ffe4e6';
                if (h.width > h.height) {
                    ctx.fillRect(h.x, h.y + 3, h.width, 2);
                } else {
                    ctx.fillRect(h.x + h.width / 2 - 1, h.y, 2, h.height);
                }
            }
            ctx.restore();
        }

        // Collectible Energy Crystals
        const bob = Math.sin(this.pulseTime * 4) * 3.5;
        for (const orb of this.orbs) {
            if (orb.collected) continue;
            ctx.save();
            const y = orb.y + bob;
            const spinWidth = Math.max(0.35, Math.abs(Math.cos(this.pulseTime * 3 + orb.x * 0.05)));
            const r = orb.radius + 2;

            ctx.translate(orb.x, y);
            ctx.scale(spinWidth, 1);
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 16;

            // Outer faceted diamond
            ctx.beginPath();
            ctx.moveTo(0, -r);
            ctx.lineTo(r * 0.75, 0);
            ctx.lineTo(0, r);
            ctx.lineTo(-r * 0.75, 0);
            ctx.closePath();
            ctx.fillStyle = '#38bdf8';
            ctx.fill();

            // Inner bright core
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.55);
            ctx.lineTo(r * 0.4, 0);
            ctx.lineTo(0, r * 0.55);
            ctx.lineTo(-r * 0.4, 0);
            ctx.closePath();
            ctx.fillStyle = '#e0f2fe';
            ctx.fill();
            ctx.restore();
        }

        // Floating Score Popups
        for (const ft of this.floatingTexts) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
            ctx.font = 'bold 14px Segoe UI, sans-serif';
            ctx.fillStyle = '#38bdf8';
            ctx.textAlign = 'center';
            ctx.fillText(ft.text, ft.x, ft.y);
            ctx.restore();
        }

        // Checkpoints
        for (const cp of this.checkpoints) {
            ctx.save();
            const color = cp.activated ? '#34d399' : '#38bdf8';
            ctx.shadowColor = color;
            ctx.shadowBlur = cp.activated ? 16 : 8;
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(cp.x + 9, cp.y + 8, 6, cp.height - 8);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(cp.x + 12, cp.y + 8, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Holographic Tutorial Hints
        for (const hint of this.hints) {
            ctx.save();
            ctx.font = '600 12px Segoe UI, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
            ctx.fillText(hint.text, hint.x, hint.y);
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
