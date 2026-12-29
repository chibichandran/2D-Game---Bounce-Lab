import { PHYSICS, moveAndCollide } from '../engine/physics.js';

/**
 * Player entity: "B-01" Kinetic Lab Bot
 * Features expressive procedural animations for idle, run, jump, fall, bounce, and land,
 * facing direction, thruster particles, and responsive platformer controls.
 */
export class Player {
    constructor(x, y, audio) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 38;
        this.vx = 0;
        this.vy = 0;

        this.speed = 340;
        this.jumpForce = 610;
        this.grounded = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;

        // Animation & visual state
        this.facing = 1; // 1 = right, -1 = left
        this.state = 'idle'; // 'idle' | 'run' | 'jump' | 'fall' | 'bounce' | 'land'
        this.animTime = 0;
        this.landTimer = 0;
        this.bounceTimer = 0;
        this.bounceCooldown = 0;
        this.standingPlatform = null;
        this.scaleX = 1;
        this.scaleY = 1;
        this.particles = [];

        this.audio = audio;
        this.keys = { left: false, right: false, jump: false };

        this._bindInput();
    }

    _bindInput() {
        this._onKeyDown = (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.keys.left = true;
            if (e.code === 'ArrowRight' || e.code === 'KeyD') this.keys.right = true;
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
                if (!this.keys.jump) {
                    this.jumpBufferTimer = 0.12;
                }
                this.keys.jump = true;
            }
        };

        this._onKeyUp = (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.keys.left = false;
            if (e.code === 'ArrowRight' || e.code === 'KeyD') this.keys.right = false;
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
                this.keys.jump = false;
                if (this.vy < -220) {
                    this.vy *= 0.55;
                }
            }
        };

        window.addEventListener('keydown', this._onKeyDown);
        window.addEventListener('keyup', this._onKeyUp);
    }

    destroy() {
        window.removeEventListener('keydown', this._onKeyDown);
        window.removeEventListener('keyup', this._onKeyUp);
    }

    _spawnParticles(count, color, speedY = -60) {
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: this.x + this.width / 2 + (Math.random() - 0.5) * 16,
                y: this.y + this.height - 2,
                vx: (Math.random() - 0.5) * 110,
                vy: speedY * (0.4 + Math.random() * 0.8),
                life: 0.25 + Math.random() * 0.2,
                maxLife: 0.45,
                radius: 2 + Math.random() * 2.5,
                color,
            });
        }
    }

    update(dt, level) {
        this.animTime += dt;
        if (this.landTimer > 0) this.landTimer = Math.max(0, this.landTimer - dt);
        if (this.bounceTimer > 0) this.bounceTimer = Math.max(0, this.bounceTimer - dt);
        if (this.bounceCooldown > 0) this.bounceCooldown = Math.max(0, this.bounceCooldown - dt);

        // Horizontal movement with smooth acceleration & deceleration
        let moveDir = 0;
        if (this.keys.left) moveDir -= 1;
        if (this.keys.right) moveDir += 1;

        const accel = this.grounded ? PHYSICS.GROUND_ACCEL : PHYSICS.AIR_ACCEL;
        if (moveDir !== 0) {
            this.facing = moveDir;
            this.vx += moveDir * accel * dt;
            if (Math.abs(this.vx) > PHYSICS.MAX_RUN_SPEED) {
                this.vx = moveDir * PHYSICS.MAX_RUN_SPEED;
            }
        } else {
            this.vx *= this.grounded ? PHYSICS.GROUND_FRICTION : PHYSICS.AIR_FRICTION;
            if (Math.abs(this.vx) < 5) this.vx = 0;
        }

        // Coyote time & jump buffer
        if (this.grounded) {
            this.coyoteTimer = 0.1;
        } else {
            this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
        }

        if (this.jumpBufferTimer > 0) {
            this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
        }

        if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
            this.vy = -this.jumpForce;
            this.grounded = false;
            this.coyoteTimer = 0;
            this.jumpBufferTimer = 0;
            this.scaleX = 0.78;
            this.scaleY = 1.24;
            this._spawnParticles(6, '#38bdf8', 40);
            this.audio.playJump();
        }

        // Gravity
        this.vy = Math.min(PHYSICS.MAX_FALL_SPEED, this.vy + PHYSICS.GRAVITY * dt);

        // Carry player with moving/floating platform if standing on one
        if (this.grounded && this.standingPlatform) {
            this.x += this.standingPlatform.dx || 0;
            this.y += this.standingPlatform.dy || 0;
        }

        // Sub-stepped movement & collision resolution
        const wasGrounded = this.grounded;
        const result = moveAndCollide(this, level.platforms, dt);
        this.grounded = result.grounded;
        this.standingPlatform = result.standingPlatform;

        if (result.bounced) {
            this.scaleX = 0.7;
            this.scaleY = 1.34;
            this.bounceTimer = 0.28;
            if (result.bounceSurface && result.bounceSurface.type === 'launcher') {
                this.facing = result.bounceSurface.dir || 1;
            }
            level.triggerBounce(result.bounceSurface, this.x + this.width / 2);
            this._spawnParticles(12, '#a855f7', 80);
            this.audio.playBounce();
        } else if (!wasGrounded && this.grounded) {
            this.scaleX = 1.25;
            this.scaleY = 0.78;
            this.landTimer = 0.14;
            this._spawnParticles(6, '#94a3b8', -30);
            this.audio.playLand();
        }

        // Determine animation state
        if (this.bounceTimer > 0) {
            this.state = 'bounce';
        } else if (!this.grounded) {
            this.state = this.vy < 0 ? 'jump' : 'fall';
        } else if (this.landTimer > 0) {
            this.state = 'land';
        } else if (Math.abs(this.vx) > 20) {
            this.state = 'run';
        } else {
            this.state = 'idle';
        }

        // Smoothly recover squash & stretch
        this.scaleX += (1 - this.scaleX) * Math.min(1, dt * 14);
        this.scaleY += (1 - this.scaleY) * Math.min(1, dt * 14);

        // High-speed motion trail during bounces/falls
        if (Math.abs(this.vy) > 560 && this.particles.length < 40) {
            this.particles.push({
                x: this.x + this.width / 2,
                y: this.y + this.height / 2,
                vx: 0,
                vy: 0,
                life: 0.12,
                maxLife: 0.12,
                radius: 6,
                color: this.state === 'bounce' ? 'rgba(168, 85, 247, 0.45)' : 'rgba(56, 189, 248, 0.35)',
            });
        }

        // Update particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt;
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    render(ctx) {
        // Render thruster/landing particles behind player
        for (const p of this.particles) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        ctx.save();
        const cx = this.x + this.width / 2;
        const by = this.y + this.height;
        ctx.translate(cx, by);

        // Slight forward lean when running
        const lean = this.state === 'run' ? this.facing * 0.08 : 0;
        ctx.rotate(lean);
        ctx.scale(this.scaleX * this.facing, this.scaleY);

        const bob = this.state === 'idle' ? Math.sin(this.animTime * 4) * 1.5 : 0;
        const runCycle = this.state === 'run' ? Math.sin(this.animTime * 16) : 0;

        // Thruster glow when jumping or bouncing
        if (this.state === 'jump' || this.state === 'bounce') {
            ctx.save();
            ctx.fillStyle = this.state === 'bounce' ? 'rgba(168, 85, 247, 0.7)' : 'rgba(56, 189, 248, 0.65)';
            ctx.beginPath();
            ctx.moveTo(-7, -2);
            ctx.lineTo(7, -2);
            ctx.lineTo(0, 10 + Math.sin(this.animTime * 40) * 3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        // Back Leg
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.roundRect(-8 - runCycle * 5, -10, 6, 10, 3);
        ctx.fill();

        // Front Leg
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.roundRect(2 + runCycle * 5, -10, 6, 10, 3);
        ctx.fill();

        // Torso (Metallic chassis)
        ctx.fillStyle = '#e2e8f0';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-11, -24 + bob, 22, 16, 5);
        ctx.fill();
        ctx.stroke();

        // Glowing Chest Energy Core
        ctx.save();
        const coreColor = this.state === 'bounce' ? '#c084fc' : '#38bdf8';
        ctx.shadowColor = coreColor;
        ctx.shadowBlur = 10;
        ctx.fillStyle = coreColor;
        ctx.beginPath();
        ctx.arc(2, -16 + bob, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Head / Helmet
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-12, -38 + bob, 24, 15, 6);
        ctx.fill();
        ctx.stroke();

        // Antenna
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-2, -38 + bob);
        ctx.lineTo(-2, -44 + bob);
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(-2, -45 + bob, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Visor
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(-6, -35 + bob, 16, 9, 3);
        ctx.fill();

        // Expressive LED Eyes
        const eyeY = this.state === 'fall' ? -30 + bob : -32 + bob;
        const eyeH = this.state === 'bounce' ? 2 : 4;
        ctx.fillStyle = this.state === 'bounce' ? '#e879f9' : '#38bdf8';
        ctx.fillRect(-2, eyeY, 3.5, eyeH);
        ctx.fillRect(5, eyeY, 3.5, eyeH);

        // Articulated Arm
        const armAngle = this.state === 'jump' || this.state === 'bounce'
            ? -0.8
            : this.state === 'run'
                ? -runCycle * 0.6
                : 0.1;
        ctx.save();
        ctx.translate(-2, -20 + bob);
        ctx.rotate(armAngle);
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(-3, 0, 6, 11, 3);
        ctx.fill();
        ctx.restore();

        ctx.restore();
    }
}
