/**
 * SceneManager coordinates transitions between named scenes
 * (menu, gameplay, pause, victory, gameover).
 */
export class SceneManager {
    constructor() {
        this.scenes = new Map();
        this.currentScene = null;
        this.currentName = null;
    }

    /**
     * Register a scene instance under a unique name.
     * @param {string} name
     * @param {object} scene
     */
    register(name, scene) {
        this.scenes.set(name, scene);
    }

    /**
     * Switch to a registered scene, calling exit() on the previous
     * and enter(params) on the next.
     * @param {string} name
     * @param {object} [params]
     */
    switchTo(name, params = {}) {
        const next = this.scenes.get(name);
        if (!next) {
            throw new Error(`Scene "${name}" is not registered.`);
        }

        if (this.currentScene && typeof this.currentScene.exit === 'function') {
            this.currentScene.exit();
        }

        this.currentScene = next;
        this.currentName = name;

        if (typeof this.currentScene.enter === 'function') {
            this.currentScene.enter(params);
        }
    }

    update(dt) {
        if (this.currentScene && typeof this.currentScene.update === 'function') {
            this.currentScene.update(dt);
        }
    }

    render(ctx) {
        if (this.currentScene && typeof this.currentScene.render === 'function') {
            this.currentScene.render(ctx);
        }
    }
}
