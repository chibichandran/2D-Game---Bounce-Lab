/**
 * AudioManager provides synthesized Web Audio API sound effects
 * with mute support and safe autoplay context unlocking.
 */
export class AudioManager {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    /**
     *Lazily initialize/resume AudioContext on first user interaction.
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
    }

    toggleMute() {
        this.muted = !this.muted;
        return this.muted;
    }

    playTone({ freq = 440, endFreq = null, duration = 0.12, type = 'sine', gain = 0.15 }) {
        if (this.muted) return;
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

        amp.gain.setValueAtTime(gain, now);
        amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(amp);
        amp.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
    }

    playJump() {
        this.playTone({ freq: 260, endFreq: 520, duration: 0.12, type: 'triangle', gain: 0.14 });
    }

    playBounce() {
        this.playTone({ freq: 180, endFreq: 680, duration: 0.18, type: 'sine', gain: 0.2 });
    }

    playOrb() {
        this.playTone({ freq: 587.33, endFreq: 880, duration: 0.1, type: 'sine', gain: 0.12 });
    }

    playHazard() {
        this.playTone({ freq: 220, endFreq: 75, duration: 0.25, type: 'sawtooth', gain: 0.16 });
    }

    playVictory() {
        if (this.muted) return;
        this.unlock();
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, idx) => {
            setTimeout(() => {
                this.playTone({ freq: n, duration: 0.16, type: 'triangle', gain: 0.14 });
            }, idx * 80);
        });
    }
}
