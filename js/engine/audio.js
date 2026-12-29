/**
 * AudioManager provides synthesized Web Audio API sound effects
 * and procedural futuristic sci-fi background music with separate
 * music and SFX volume controls.
 */
export class AudioManager {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.musicVolume = 0.35;
        this.sfxVolume = 0.75;
        this.musicTimer = null;
        this.stepIndex = 0;
        this.musicPlaying = false;
    }

    /**
     * Lazily initialize/resume AudioContext on first user interaction
     * and start the ambient sci-fi music loop.
     */
    unlock() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        if (!this.musicPlaying && this.ctx) {
            this.startMusic();
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        return this.muted;
    }

    setMusicVolume(val) {
        this.musicVolume = Math.max(0, Math.min(1, Number(val)));
    }

    setSfxVolume(val) {
        this.sfxVolume = Math.max(0, Math.min(1, Number(val)));
    }

    startMusic() {
        if (this.musicPlaying || !this.ctx) return;
        this.musicPlaying = true;
        // Ambient futuristic sci-fi arpeggio (A minor / Dorian feel)
        const arpNotes = [220, 261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
        const bassNotes = [110, 110, 98, 98, 87.31, 87.31, 98, 110];

        this.musicTimer = setInterval(() => {
            if (this.muted || this.musicVolume <= 0.01 || !this.ctx || this.ctx.state !== 'running') {
                return;
            }
            const note = arpNotes[this.stepIndex % arpNotes.length];
            this._playMusicTone(note, 0.24, 'sine', 0.08 * this.musicVolume);

            if (this.stepIndex % 2 === 0) {
                const bass = bassNotes[Math.floor(this.stepIndex / 2) % bassNotes.length];
                this._playMusicTone(bass, 0.42, 'triangle', 0.1 * this.musicVolume);
            }
            this.stepIndex++;
        }, 280);
    }

    _playMusicTone(freq, duration, type, gainVal) {
        if (!this.ctx || gainVal <= 0.001) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const amp = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        amp.gain.setValueAtTime(gainVal, now);
        amp.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(amp);
        amp.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
    }

    playTone({ freq = 440, endFreq = null, duration = 0.12, type = 'sine', gain = 0.15 }) {
        if (this.muted || this.sfxVolume <= 0.01) return;
        this.unlock();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const amp = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq !== null) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        }

        amp.gain.setValueAtTime(gain * this.sfxVolume, now);
        amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(amp);
        amp.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
    }

    playJump() {
        this.playTone({ freq: 260, endFreq: 520, duration: 0.12, type: 'triangle', gain: 0.16 });
    }

    playBounce() {
        this.playTone({ freq: 180, endFreq: 720, duration: 0.18, type: 'sine', gain: 0.22 });
    }

    playLand() {
        this.playTone({ freq: 140, endFreq: 65, duration: 0.07, type: 'sine', gain: 0.12 });
    }

    playOrb() {
        this.playTone({ freq: 587.33, endFreq: 880, duration: 0.11, type: 'sine', gain: 0.15 });
    }

    playButton() {
        this.playTone({ freq: 480, endFreq: 640, duration: 0.05, type: 'sine', gain: 0.1 });
    }

    playHazard() {
        this.playTone({ freq: 220, endFreq: 70, duration: 0.26, type: 'sawtooth', gain: 0.18 });
    }

    playVictory() {
        if (this.muted || this.sfxVolume <= 0.01) return;
        this.unlock();
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, idx) => {
            setTimeout(() => {
                this.playTone({ freq: n, duration: 0.16, type: 'triangle', gain: 0.16 });
            }, idx * 80);
        });
    }
}
