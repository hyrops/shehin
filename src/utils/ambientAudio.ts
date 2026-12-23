/**
 * Soft synthesized ambient wedding chime loop using Web Audio API.
 * Avoids relying on fragile external audio files while providing a calm,
 * romantic soundscape when the guest opens the invitation.
 */
class AmbientAudioPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private playing = false;
  private step = 0;

  private readonly chords: number[][] = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // Gadd9
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.08;
        this.masterGain.connect(this.ctx.destination);
      } catch {
        return null;
      }
    }
    return this.ctx;
  }

  private playSoftChord(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !this.playing) return;

    const chord = this.chords[this.step % this.chords.length];
    this.step += 1;
    const now = ctx.currentTime;

    chord.forEach((freq, idx) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.22);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.22);
        gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.25 : 0.12, now + idx * 0.22 + 0.9);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.22 + 4.4);

        osc.connect(gain);
        gain.connect(master);
        osc.start(now + idx * 0.22);
        osc.stop(now + idx * 0.22 + 4.6);
      } catch {
        // Ignore transient Web Audio errors on restricted devices
      }
    });
  }

  start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => undefined);
    }
    if (this.playing) return true;
    this.playing = true;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.25);
    }
    this.playSoftChord();
    this.intervalId = window.setInterval(() => {
      this.playSoftChord();
    }, 4600);
    return true;
  }

  setMuted(muted: boolean): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!muted) {
      this.start();
      if (ctx && master) {
        master.gain.setTargetAtTime(0.08, ctx.currentTime, 0.2);
      }
      return;
    }
    if (ctx && master) {
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18);
    }
    this.playing = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  stop(): void {
    this.playing = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export const ambientAudio = new AmbientAudioPlayer();
