import { aabbIntersects, circleIntersectsAABB, checkHazards } from '../engine/physics.js';
import { LabEnvironment } from './environment.js';
import { Level } from './level.js';
import { Player } from './player.js';

const sharedEnvironment = new LabEnvironment(960, 540);

export class MenuScene {
    constructor(game) {
        this.game = game;
    }

    enter() {
        this.game.ui.setHudVisible(false);
        this.game.ui.showMenuSubView('main');
        this.game.ui.showScreen('menu');
    }

    update(dt) {
        sharedEnvironment.update(dt);
    }

    render(ctx) {
        sharedEnvironment.render(ctx, 0);
    }
}

export class GameplayScene {
    constructor(game) {
        this.game = game;
        this.level = null;
        this.player = null;
        this.elapsed = 0;
        this.score = 0;
        this.levelIndex = 0;
        this.activeSpawn = null;
    }

    enter(params = {}) {
        if (typeof params.levelIndex === 'number') {
            this.levelIndex = params.levelIndex;
        }
        if (!params.resume) {
            this.level = new Level(this.levelIndex);
            sharedEnvironment.setTheme(this.level.id === 2 ? 'reactor' : 'training');
            this.activeSpawn = { ...this.level.spawn };
            if (this.player) this.player.destroy();
            this.player = new Player(this.activeSpawn.x, this.activeSpawn.y, this.game.audio);
            this.elapsed = 0;
            this.score = 0;
        }
        this.game.ui.hideAllScreens();
        this.game.ui.setHudVisible(true);
    }

    update(dt) {
        this.elapsed += dt;
        sharedEnvironment.update(dt);
        this.level.update(dt);
        this.player.update(dt, this.level);

        // Crystal collection (duplicate-safe)
        for (const orb of this.level.orbs) {
            if (orb.collected) continue;
            if (circleIntersectsAABB(orb, this.player)) {
                if (this.level.collectCrystal(orb)) {
                    this.score += 100;
                    this.game.audio.playOrb();
                }
            }
        }

        // Checkpoint activation
        for (const cp of this.level.checkpoints) {
            if (!cp.activated && aabbIntersects(this.player, cp)) {
                cp.activated = true;
                this.activeSpawn = { x: cp.x, y: cp.y - 6 };
                this.game.audio.playOrb();
            }
        }

        // Hazard collision (respawn at checkpoint if activated, else game over)
        if (checkHazards(this.player, this.level.hazards)) {
            this.game.audio.playHazard();
            const hasCheckpoint = this.level.checkpoints.some((c) => c.activated);
            if (hasCheckpoint) {
                this.player.x = this.activeSpawn.x;
                this.player.y = this.activeSpawn.y;
                this.player.vx = 0;
                this.player.vy = 0;
            } else {
                this.game.scenes.switchTo('gameover', { levelIndex: this.levelIndex });
                return;
            }
        }

        // Goal collision
        if (aabbIntersects(this.player, this.level.goal)) {
            this.score += 500; // Chamber completion bonus
            this.game.audio.playVictory();
            this.game.scenes.switchTo('victory', {
                levelIndex: this.levelIndex,
                score: this.score,
                collected: this.level.collectedOrbs,
                total: this.level.totalOrbs,
                elapsed: this.elapsed,
            });
            return;
        }

        this.game.ui.updateHud({
            level: this.level.id,
            score: this.score,
            collected: this.level.collectedOrbs,
            total: this.level.totalOrbs,
            elapsed: this.elapsed,
        });
    }

    render(ctx) {
        const cameraX = this.player ? this.player.x * 0.15 : 0;
        sharedEnvironment.render(ctx, cameraX);
        this.level.render(ctx);
        this.player.render(ctx);
    }
}

export class PauseScene {
    constructor(game) {
        this.game = game;
    }

    enter() {
        this.game.ui.showPauseSubView('main');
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
