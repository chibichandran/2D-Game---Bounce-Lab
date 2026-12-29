/**
 * UIManager handles DOM overlays (Menu, Pause, Victory, Game Over)
 * and live HUD updates.
 */
export class UIManager {
    constructor() {
        this.hud = document.getElementById('hud');
        this.hudLevel = document.getElementById('hud-level');
        this.hudPoints = document.getElementById('hud-points');
        this.hudScore = document.getElementById('hud-score');
        this.hudProgressFill = document.getElementById('hud-progress-fill');
        this.hudTime = document.getElementById('hud-time');

        this.screens = {
            menu: document.getElementById('screen-menu'),
            pause: document.getElementById('screen-pause'),
            victory: document.getElementById('screen-victory'),
            gameover: document.getElementById('screen-gameover'),
        };

        this.victoryOrbs = document.getElementById('victory-orbs');
        this.victoryPoints = document.getElementById('victory-points');
        this.victoryTime = document.getElementById('victory-time');
        this.btnMute = document.getElementById('btn-mute');

        this.menuMainView = document.getElementById('menu-main-view');
        this.menuLevelsView = document.getElementById('menu-levels-view');
        this.menuSettingsView = document.getElementById('menu-settings-view');
        this.pauseMainView = document.getElementById('pause-main-view');
        this.pauseSettingsView = document.getElementById('pause-settings-view');
        this.btnSettingAudio = document.getElementById('btn-setting-audio');
    }

    showScreen(name) {
        Object.entries(this.screens).forEach(([key, el]) => {
            el.classList.toggle('hidden', key !== name);
        });
    }

    hideAllScreens() {
        Object.values(this.screens).forEach((el) => el.classList.add('hidden'));
    }

    setHudVisible(visible) {
        this.hud.classList.toggle('hidden', !visible);
    }

    updateHud({ level, score, collected, total, elapsed }) {
        this.hudLevel.textContent = String(level);
        this.hudPoints.textContent = String(score);
        this.hudScore.textContent = `${collected} / ${total}`;
        const pct = total > 0 ? Math.round((collected / total) * 100) : 0;
        this.hudProgressFill.style.width = `${pct}%`;
        this.hudTime.textContent = this.formatTime(elapsed);
    }

    setVictoryStats({ score, collected, total, elapsed }) {
        this.victoryOrbs.textContent = `${collected} / ${total}`;
        this.victoryPoints.textContent = String(score);
        this.victoryTime.textContent = this.formatTime(elapsed);
    }

    showMenuSubView(view) {
        this.menuMainView.classList.toggle('hidden', view !== 'main');
        this.menuLevelsView.classList.toggle('hidden', view !== 'levels');
        this.menuSettingsView.classList.toggle('hidden', view !== 'settings');
    }

    showPauseSubView(view) {
        this.pauseMainView.classList.toggle('hidden', view !== 'main');
        this.pauseSettingsView.classList.toggle('hidden', view !== 'settings');
    }

    setMuted(muted) {
        this.btnMute.textContent = muted ? '🔇' : '🔊';
        if (this.btnSettingAudio) {
            this.btnSettingAudio.textContent = muted ? 'OFF' : 'ON';
        }
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    bindActions(handlers) {
        document.getElementById('btn-play').addEventListener('click', handlers.onPlay);
        document.getElementById('btn-levels').addEventListener('click', () => this.showMenuSubView('levels'));
        document.getElementById('btn-levels-back').addEventListener('click', () => this.showMenuSubView('main'));
        document.getElementById('btn-settings').addEventListener('click', () => this.showMenuSubView('settings'));
        document.getElementById('btn-settings-back').addEventListener('click', () => this.showMenuSubView('main'));
        document.getElementById('btn-exit').addEventListener('click', handlers.onExit);

        document.querySelectorAll('.level-card').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.level || 0);
                handlers.onSelectLevel(idx);
            });
        });

        this.btnSettingAudio.addEventListener('click', handlers.onToggleMute);
        const musicSlider = document.getElementById('slider-music');
        const pauseMusicSlider = document.getElementById('pause-slider-music');
        const sfxSlider = document.getElementById('slider-sfx');
        const pauseSfxSlider = document.getElementById('pause-slider-sfx');

        const syncMusic = (val) => {
            musicSlider.value = val;
            pauseMusicSlider.value = val;
            handlers.onMusicVolume(val);
        };
        const syncSfx = (val) => {
            sfxSlider.value = val;
            pauseSfxSlider.value = val;
            handlers.onSfxVolume(val);
        };

        musicSlider.addEventListener('input', (e) => syncMusic(e.target.value));
        pauseMusicSlider.addEventListener('input', (e) => syncMusic(e.target.value));
        sfxSlider.addEventListener('input', (e) => syncSfx(e.target.value));
        pauseSfxSlider.addEventListener('input', (e) => syncSfx(e.target.value));

        document.getElementById('btn-settings-pause').addEventListener('click', () => this.showPauseSubView('settings'));
        document.getElementById('btn-pause-settings-back').addEventListener('click', () => this.showPauseSubView('main'));
        document.getElementById('btn-pause').addEventListener('click', handlers.onPause);
        document.getElementById('btn-resume').addEventListener('click', handlers.onResume);
        document.getElementById('btn-restart-pause').addEventListener('click', handlers.onRestart);
        document.getElementById('btn-menu-pause').addEventListener('click', handlers.onMenu);
        document.getElementById('btn-next-level').addEventListener('click', handlers.onNextLevel);
        document.getElementById('btn-menu-victory').addEventListener('click', handlers.onMenu);
        document.getElementById('btn-retry').addEventListener('click', handlers.onRestart);
        document.getElementById('btn-menu-gameover').addEventListener('click', handlers.onMenu);
        this.btnMute.addEventListener('click', handlers.onToggleMute);
    }
}
