import { AssetManager } from './engine/assets.js';
import { AudioManager } from './engine/audio.js';
import { SceneManager } from './engine/sceneManager.js';
import { UIManager } from './game/ui.js';
import {
    MenuScene,
    GameplayScene,
    PauseScene,
    VictoryScene,
    GameOverScene,
} from './game/scenes.js';

const BASE_WIDTH = 960;
const BASE_HEIGHT = 540;

class BounceLabGame {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.container = document.getElementById('canvas-container');
        this.ctx = this.canvas.getContext('2d', { alpha: false });

        this.assets = new AssetManager();
        this.assets.initDefaults();

        this.audio = new AudioManager();
        this.ui = new UIManager();
        this.scenes = new SceneManager();

        this.gameplayScene = new GameplayScene(this);
        this.scenes.register('menu', new MenuScene(this));
        this.scenes.register('gameplay', this.gameplayScene);
        this.scenes.register('pause', new PauseScene(this));
        this.scenes.register('victory', new VictoryScene(this));
        this.scenes.register('gameover', new GameOverScene(this));

        this._bindUI();
        this._bindGlobalKeys();
        this._setupResponsiveScaling();

        document.addEventListener('click', (e) => {
            if (e.target.closest('button')) {
                this.audio.playButton();
            }
        });

        this.lastTime = 0;
        this.scenes.switchTo('menu');
        requestAnimationFrame((ts) => this._loop(ts));
    }

    _bindUI() {
        this.ui.bindActions({
            onPlay: () => {
                this.audio.unlock();
                this.scenes.switchTo('gameplay', { levelIndex: 0 });
            },
            onSelectLevel: (levelIndex) => {
                this.audio.unlock();
                this.scenes.switchTo('gameplay', { levelIndex });
            },
            onExit: () => {
                window.close();
            },
            onPause: () => {
                if (this.scenes.currentName === 'gameplay') {
                    this.scenes.switchTo('pause');
                }
            },
            onResume: () => {
                if (this.scenes.currentName === 'pause') {
                    this.scenes.switchTo('gameplay', { resume: true });
                }
            },
            onRestart: () => {
                this.scenes.switchTo('gameplay', { levelIndex: this.gameplayScene.levelIndex });
            },
            onNextLevel: () => {
                this.scenes.switchTo('gameplay', { levelIndex: this.gameplayScene.levelIndex + 1 });
            },
            onMenu: () => {
                this.scenes.switchTo('menu');
            },
            onToggleMute: () => {
                const muted = this.audio.toggleMute();
                this.ui.setMuted(muted);
            },
            onMusicVolume: (val) => {
                this.audio.setMusicVolume(val);
            },
            onSfxVolume: (val) => {
                this.audio.setSfxVolume(val);
            },
        });
    }

    _bindGlobalKeys() {
        window.addEventListener('keydown', (e) => {
            if (e.code === 'Escape' || e.code === 'KeyP') {
                if (this.scenes.currentName === 'gameplay') {
                    this.scenes.switchTo('pause');
                } else if (this.scenes.currentName === 'pause') {
                    this.scenes.switchTo('gameplay', { resume: true });
                }
            } else if (e.code === 'KeyM') {
                const muted = this.audio.toggleMute();
                this.ui.setMuted(muted);
            }
        });
    }

    _setupResponsiveScaling() {
        const resize = () => {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const scale = Math.min(vw / BASE_WIDTH, vh / BASE_HEIGHT, 1.35);
            const w = Math.floor(BASE_WIDTH * scale);
            const h = Math.floor(BASE_HEIGHT * scale);
            this.container.style.width = `${w}px`;
            this.container.style.height = `${h}px`;
        };
        window.addEventListener('resize', resize);
        resize();
    }

    _loop(timestamp) {
        const dt = Math.min(0.05, (timestamp - this.lastTime) / 1000 || 0);
        this.lastTime = timestamp;

        this.scenes.update(dt);
        this.ctx.clearRect(0, 0, BASE_WIDTH, BASE_HEIGHT);
        this.scenes.render(this.ctx);

        requestAnimationFrame((ts) => this._loop(ts));
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new BounceLabGame();
});
