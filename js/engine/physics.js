/**
 * Physics constants and 2D AABB collision helpers.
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
};

/**
 * Check if two axis-aligned bounding boxes overlap.
 * @param {{x:number, y:number, width:number, height:number}} a
 * @param {{x:number, y:number, width:number, height:number}} b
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
 * Resolve horizontal movement against solid platforms.
 */
export function resolveHorizontal(entity, platforms) {
    for (const p of platforms) {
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
 * Resolve vertical movement against solid and bounce platforms.
 * Returns { grounded: boolean, bounced: boolean }.
 */
export function resolveVertical(entity, platforms) {
    let grounded = false;
    let bounced = false;

    for (const p of platforms) {
        if (aabbIntersects(entity, p)) {
            if (entity.vy > 0) {
                entity.y = p.y - entity.height;
                if (p.type === 'bounce') {
                    entity.vy = -(p.bounceForce || 780);
                    bounced = true;
                } else {
                    entity.vy = 0;
                    grounded = true;
                }
            } else if (entity.vy < 0) {
                entity.y = p.y + p.height;
                entity.vy = 0;
            }
        }
    }

    return { grounded, bounced };
}
