import { aabbIntersects } from '../engine/physics.js';
import { Level } from './level.js';
import { Player } from './player.js';

function drawLabBackground(ctx, assets, width, height) {
    const grid = assets.get('lab-grid');
    if (grid) {
        const pattern = ctx.createPattern(grid, 'repeat');
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, width, height);
    } else {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, width, height);
    }
}

export class MenuScene {
    constructor(game) {
        this.game = game;
    }

    enter() {
        this.game.ui.setHudVisible(false);
        this.game.ui.showScreen('menu');
    }

    update() {}

    render(ctx) {
        drawLabBackground(ctx, this.game.assets, 960, 540);
    }
}

export class GameplayScene {
    constructor(game) {
        this.game = game;
        this.level = null;
        this.player = null;
        this.elapsed = 0;
        this.levelIndex = 0;
    }

    enter(params = {}) {
        if (typeof params.levelIndex === 'number') {
            this.levelIndex = params.levelIndex;
        }
        if (!params.resume) {
            this.level = new Level(this.levelIndex);
            if (this.player) this.player.destroy();
            this.player = new Player(this.level.spawn.x, this.level.spawn.y, this.game.audio);
            this.elapsed = 0;
        }
        this.game.ui.hideAllScreens();
        this.game.ui.setHudVisible(true);
    }

    update(dt) {
        this.elapsed += dt;
        this.level.update(dt);
        this.player.update(dt, this.level);

        // Orb collection
        for (const orb of this.level.orbs) {
            if (orb.collected) continue;
            const orbBox = {
                x: orb.x - orb.radius,
                y: orb.y - orb.radius,
                width: orb.radius * 2,
                height: orb.radius * 2,
            };
            if (aabbIntersects(this.player, orbBox)) {
                orb.collected = true;
                this.game.audio.playOrb();
            }
        }

        // Hazard collision
        for (const h of this.level.hazards) {
            if (aabbIntersects(this.player, h)) {
                this.game.audio.playHazard();
                this.game.scenes.switchTo('gameover', { levelIndex: this.levelIndex });
                return;
            }
        }

        // Goal collision
        if (aabbIntersects(this.player, this.level.goal)) {
            this.game.audio.playVictory();
            this.game.scenes.switchTo('victory', {
                levelIndex: this.levelIndex,
                collected: this.level.collectedOrbs,
                total: this.level.totalOrbs,
                elapsed: this.elapsed,
            });
            return;
        }

        this.game.ui.updateHud({
            level: this.level.id,
            collected: this.level.collectedOrbs,
            total: this.level.totalOrbs,
            elapsed: this.elapsed,
        });
    }

    render(ctx) {
        drawLabBackground(ctx, this.game.assets, 960, 540);
        this.level.render(ctx);
        this.player.render(ctx);
    }
}

export class PauseScene {
    constructor(game) {
        this.game = game;
    }

    enter() {
        this.game.ui.showScreen('pause');
    }

    update() {}

    render(ctx) {
        // Render frozen gameplay behind pause overlay
        this.game.gameplayScene.render(ctx);
    }
}

export class VictoryScene {
    constructor(game) {
        this.game = game;
        this.params = {};
    }

    enter(params = {}) {
        this.params = params;
        this.game.ui.setHudVisible(false);
        this.game.ui.setVictoryStats(params);
        this.game.ui.showScreen('victory');
    }

    update() {}

    render(ctx) {
        this.game.gameplayScene.render(ctx);
    }
}

export class GameOverScene {
    constructor(game) {
        this.game = game;
    }

    enter() {
        this.game.ui.setHudVisible(false);
        this.game.ui.showScreen('gameover');
    }

    update() {}

    render(ctx) {
        this.game.gameplayScene.render(ctx);
    }
}
