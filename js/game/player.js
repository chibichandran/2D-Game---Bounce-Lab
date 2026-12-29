import { PHYSICS, resolveHorizontal, resolveVertical } from '../engine/physics.js';

/**
 * Player entity with responsive platformer controls, coyote time,
 * jump buffering, and squash-and-stretch animation.
 */
export class Player {
    constructor(x, y, audio) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 36;
        this.vx = 0;
        this.vy = 0;

        this.speed = 340;
        this.jumpForce = 610;
        this.grounded = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;

        this.scaleX = 1;
        this.scaleY = 1;
        this.audio = audio;

        this.keys = {
            left: false,
            right: false,
            jump: false,
        };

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
                // Variable jump height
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

    update(dt, level) {
        // Horizontal movement
        let moveDir = 0;
        if (this.keys.left) moveDir -= 1;
        if (this.keys.right) moveDir += 1;

        if (moveDir !== 0) {
            this.vx = moveDir * this.speed;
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
            this.scaleY = 1.25;
            this.audio.playJump();
        }

        // Gravity
        this.vy = Math.min(PHYSICS.MAX_FALL_SPEED, this.vy + PHYSICS.GRAVITY * dt);

        // Move & resolve X
        this.x += this.vx * dt;
        resolveHorizontal(this, level.platforms);

        // Move & resolve Y
        this.y += this.vy * dt;
        const wasGrounded = this.grounded;
        const result = resolveVertical(this, level.platforms);
        this.grounded = result.grounded;

        if (result.bounced) {
            this.scaleX = 0.72;
            this.scaleY = 1.32;
            this.audio.playBounce();
        } else if (!wasGrounded && this.grounded) {
            this.scaleX = 1.22;
            this.scaleY = 0.8;
        }

        // Smoothly recover squash & stretch
        this.scaleX += (1 - this.scaleX) * Math.min(1, dt * 14);
        this.scaleY += (1 - this.scaleY) * Math.min(1, dt * 14);
    }

    render(ctx) {
        ctx.save();
        const cx = this.x + this.width / 2;
        const by = this.y + this.height;
        ctx.translate(cx, by);
        ctx.scale(this.scaleX, this.scaleY);

        // Body
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.roundRect(-this.width / 2, -this.height, this.width, this.height, 6);
        ctx.fill();

        // Visor / eyes
        ctx.fillStyle = '#082f49';
        ctx.fillRect(-this.width / 2 + 5, -this.height + 8, this.width - 10, 8);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(-this.width / 2 + 8, -this.height + 10, 4, 4);
        ctx.fillRect(this.width / 2 - 12, -this.height + 10, 4, 4);

        ctx.restore();
    }
}
