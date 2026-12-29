/**
 * Physics constants and 2D AABB / Circle collision helpers.
 */
export const PHYSICS = {
    GRAVITY: 1650,
    MAX_FALL_SPEED: 980,
    MAX_RUN_SPEED: 340,
    GROUND_ACCEL: 2400,
    AIR_ACCEL: 1600,
    GROUND_FRICTION: 0.82,
    AIR_FRICTION: 0.92,
    WORLD_WIDTH: 960,
    WORLD_HEIGHT: 540,
    MAX_STEP_PX: 8,
};

const BOUNCE_TYPES = new Set(['bounce', 'spring', 'trampoline', 'launcher', 'hyper']);

/**
 * Check if two axis-aligned bounding boxes overlap.
 */
export function aabbIntersects(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

/**
 * Circle vs AABB overlap for accurate collectible orb detection.
 */
export function circleIntersectsAABB(circle, box) {
    const closestX = Math.max(box.x, Math.min(circle.x, box.x + box.width));
    const closestY = Math.max(box.y, Math.min(circle.y, box.y + box.height));
    const dx = circle.x - closestX;
    const dy = circle.y - closestY;
    return dx * dx + dy * dy < circle.radius * circle.radius;
}

/**
 * Resolve horizontal side collisions against platforms.
 */
export function resolveHorizontal(entity, platforms) {
    for (const p of platforms) {
        if (p.active === false) continue;
        if (aabbIntersects(entity, p)) {
            if (entity.vx > 0) {
                entity.x = p.x - entity.width;
                entity.vx = 0;
            } else if (entity.vx < 0) {
                entity.x = p.x + p.width;
                entity.vx = 0;
            }
        }
    }
}

/**
 * Resolve vertical landing, underside (head bump), and bounce surface collisions.
 */
export function resolveVertical(entity, platforms, prevBottom) {
    let grounded = false;
    let bounced = false;
    let bounceSurface = null;
    let standingPlatform = null;

    for (const p of platforms) {
        if (p.active === false) continue;
        if (aabbIntersects(entity, p)) {
            if (entity.vy > 0 && prevBottom <= p.y + 6) {
                entity.y = p.y - entity.height;
                if (BOUNCE_TYPES.has(p.type) && (entity.bounceCooldown || 0) <= 0) {
                    const defaultForce =
                        p.type === 'trampoline' ? 960 :
                        p.type === 'hyper' ? 1120 :
                        p.type === 'launcher' ? 680 : 740;
                    entity.vy = -(p.bounceForce || defaultForce);
                    if (p.type === 'launcher') {
                        entity.vx = (p.dir || 1) * (p.launchVx || 560);
                    }
                    entity.bounceCooldown = 0.08;
                    bounced = true;
                    bounceSurface = p;
                } else {
                    entity.vy = 0;
                    grounded = true;
                    standingPlatform = p;
                }
            } else if (entity.vy < 0) {
                // Underside collision
                entity.y = p.y + p.height;
                entity.vy = 0;
            }
        }
    }

    return { grounded, bounced, bounceSurface, standingPlatform };
}

/**
 * Sub-stepped movement & collision to prevent tunneling during fast bounces or falls.
 */
export function moveAndCollide(entity, platforms, dt) {
    const totalDx = entity.vx * dt;
    const totalDy = entity.vy * dt;
    const steps = Math.max(
        1,
        Math.ceil(Math.max(Math.abs(totalDx), Math.abs(totalDy)) / PHYSICS.MAX_STEP_PX)
    );
    const stepDx = totalDx / steps;
    const stepDy = totalDy / steps;

    let grounded = false;
    let bounced = false;
    let bounceSurface = null;
    let standingPlatform = null;

    for (let i = 0; i < steps; i++) {
        // Horizontal step
        entity.x += stepDx;
        resolveHorizontal(entity, platforms);
        if (entity.x < 0) {
            entity.x = 0;
            entity.vx = 0;
        } else if (entity.x + entity.width > PHYSICS.WORLD_WIDTH) {
            entity.x = PHYSICS.WORLD_WIDTH - entity.width;
            entity.vx = 0;
        }

        // Vertical step
        const prevBottom = entity.y + entity.height;
        entity.y += stepDy;
        const res = resolveVertical(entity, platforms, prevBottom);
        if (res.grounded) {
            grounded = true;
            standingPlatform = res.standingPlatform;
        }
        if (res.bounced) {
            bounced = true;
            bounceSurface = res.bounceSurface;
            break; // Stop remaining sub-steps on bounce launch
        }

        if (entity.y < 0) {
            entity.y = 0;
            entity.vy = 0;
        } else if (entity.y + entity.height > PHYSICS.WORLD_HEIGHT) {
            entity.y = PHYSICS.WORLD_HEIGHT - entity.height;
            entity.vy = 0;
            grounded = true;
        }
    }

    return { grounded, bounced, bounceSurface, standingPlatform };
}

/**
 * Check hazard collisions with a slightly forgiving inner hitbox.
 * Supports static/moving lasers, active electric fields, and rotating spinners.
 */
export function checkHazards(entity, hazards, inset = 4) {
    const hurtBox = {
        x: entity.x + inset,
        y: entity.y + inset,
        width: Math.max(4, entity.width - inset * 2),
        height: Math.max(4, entity.height - inset * 2),
    };
    const eCx = hurtBox.x + hurtBox.width / 2;
    const eCy = hurtBox.y + hurtBox.height / 2;

    for (const h of hazards) {
        if (h.active === false) continue;

        if (h.type === 'spinner') {
            // Check 5 sample points along each arm of the rotating bar
            const angle = h.angle || 0;
            const r = h.radius || 36;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            for (let t = -1; t <= 1; t += 0.25) {
                const px = h.cx + cos * r * t;
                const py = h.cy + sin * r * t;
                if (
                    px >= hurtBox.x &&
                    px <= hurtBox.x + hurtBox.width &&
                    py >= hurtBox.y &&
                    py <= hurtBox.y + hurtBox.height
                ) {
                    return true;
                }
            }
        } else if (aabbIntersects(hurtBox, h)) {
            return true;
        }
    }
    return false;
}
