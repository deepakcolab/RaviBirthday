export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  durationSec: number;
  bpm: number;
  wave: OscillatorType;
  harmonyWave: OscillatorType;
  melody: Array<{ note: number; beats: number }>;
  chords: number[][];
  isCustom?: boolean;
  customUrl?: string;
}

// Original celebratory instrumental tracks synthesized cleanly via Web Audio API
export const DEFAULT_TRACKS: MusicTrack[] = [
  {
    id: 'golden-eve',
    title: 'Golden Eve Chimes',
    artist: 'Birthday Music Box',
    mood: 'Warm & Joyful',
    durationSec: 48,
    bpm: 108,
    wave: 'triangle',
    harmonyWave: 'sine',
    melody: [
      { note: 523.25, beats: 1 }, // C5
      { note: 659.25, beats: 1 }, // E5
      { note: 783.99, beats: 1.5 }, // G5
      { note: 880.0, beats: 0.5 }, // A5
      { note: 783.99, beats: 2 }, // G5
      { note: 659.25, beats: 1 }, // E5
      { note: 587.33, beats: 1 }, // D5
      { note: 659.25, beats: 1 }, // E5
      { note: 783.99, beats: 1 }, // G5
      { note: 1046.5, beats: 2 }, // C6
      { note: 880.0, beats: 1 }, // A5
      { note: 783.99, beats: 1 }, // G5
      { note: 659.25, beats: 1.5 }, // E5
      { note: 587.33, beats: 0.5 }, // D5
      { note: 523.25, beats: 2 }, // C5
      { note: 587.33, beats: 1 }, // D5
      { note: 659.25, beats: 1 }, // E5
      { note: 783.99, beats: 2 }, // G5
    ],
    chords: [
      [261.63, 329.63, 392.0], // C major
      [220.0, 261.63, 329.63], // A minor
      [174.61, 220.0, 261.63], // F major
      [196.0, 246.94, 293.66], // G major
    ],
  },
  {
    id: 'midnight-starlight',
    title: 'Midnight Starlight Lounge',
    artist: 'Lo-Fi Celebration Keys',
    mood: 'Chill & Heartfelt',
    durationSec: 56,
    bpm: 84,
    wave: 'sine',
    harmonyWave: 'triangle',
    melody: [
      { note: 440.0, beats: 1.5 }, // A4
      { note: 523.25, beats: 0.5 }, // C5
      { note: 587.33, beats: 1 }, // D5
      { note: 659.25, beats: 1 }, // E5
      { note: 587.33, beats: 2 }, // D5
      { note: 523.25, beats: 1 }, // C5
      { note: 440.0, beats: 1 }, // A4
      { note: 392.0, beats: 1.5 }, // G4
      { note: 440.0, beats: 0.5 }, // A4
      { note: 523.25, beats: 2 }, // C5
      { note: 659.25, beats: 1 }, // E5
      { note: 587.33, beats: 1 }, // D5
      { note: 523.25, beats: 2 }, // C5
      { note: 392.0, beats: 2 }, // G4
    ],
    chords: [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
    ],
  },
  {
    id: 'marigold-sunrise',
    title: 'Marigold Sunrise',
    artist: 'Festive Acoustic Marimba',
    mood: 'Bright & Uplifting',
    durationSec: 44,
    bpm: 118,
    wave: 'triangle',
    harmonyWave: 'sine',
    melody: [
      { note: 587.33, beats: 0.5 }, // D5
      { note: 659.25, beats: 0.5 }, // E5
      { note: 739.99, beats: 1 }, // F#5
      { note: 880.0, beats: 1 }, // A5
      { note: 987.77, beats: 1 }, // B5
      { note: 880.0, beats: 1 }, // A5
      { note: 739.99, beats: 1 }, // F#5
      { note: 659.25, beats: 2 }, // E5
      { note: 587.33, beats: 1 }, // D5
      { note: 739.99, beats: 1 }, // F#5
      { note: 880.0, beats: 1.5 }, // A5
      { note: 1174.66, beats: 0.5 }, // D6
      { note: 987.77, beats: 1 }, // B5
      { note: 880.0, beats: 1 }, // A5
      { note: 739.99, beats: 2 }, // F#5
    ],
    chords: [
      [146.83, 220.0, 293.66, 369.99], // D major
      [196.0, 246.94, 293.66, 392.0], // G major
      [220.0, 277.18, 329.63, 440.0], // A major
      [146.83, 220.0, 293.66, 369.99], // D major
    ],
  },
  {
    id: 'brotherhood-anthem',
    title: 'Cheers to Brotherhood',
    artist: 'Celebration Synth Suite',
    mood: 'Anthemic & Emotional',
    durationSec: 52,
    bpm: 96,
    wave: 'sine',
    harmonyWave: 'sine',
    melody: [
      { note: 392.0, beats: 1 }, // G4
      { note: 493.88, beats: 1 }, // B4
      { note: 587.33, beats: 2 }, // D5
      { note: 659.25, beats: 1 }, // E5
      { note: 587.33, beats: 1 }, // D5
      { note: 493.88, beats: 2 }, // B4
      { note: 523.25, beats: 1 }, // C5
      { note: 587.33, beats: 1 }, // D5
      { note: 659.25, beats: 1.5 }, // E5
      { note: 783.99, beats: 0.5 }, // G5
      { note: 739.99, beats: 2 }, // F#5
      { note: 587.33, beats: 1 }, // D5
      { note: 659.25, beats: 1 }, // E5
      { note: 783.99, beats: 2 }, // G5
    ],
    chords: [
      [196.0, 246.94, 293.66], // G
      [164.81, 196.0, 246.94], // Em
      [130.81, 164.81, 196.0], // C
      [146.83, 185.0, 220.0], // D
    ],
  },
];

class CelebrationAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private schedulerTimer: number | null = null;
  private stepIndex = 0;
  private chordIndex = 0;
  private currentTrack: MusicTrack | null = null;
  private isPlaying = false;
  private volume = 0.65;
  private muted = false;

  // Custom HTML5 audio support
  private customAudioEl: HTMLAudioElement | null = null;
  private customSourceNode: MediaElementAudioSourceNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.8;
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public getFrequencyData(): Uint8Array {
    if (!this.analyser) return new Uint8Array(32);
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    return data;
  }

  private playNote(freq: number, durationSec: number, type: OscillatorType, gainPeak: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.12, durationSec));

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  private playChord(freqs: number[], durationSec: number, type: OscillatorType) {
    freqs.forEach((f) => this.playNote(f, durationSec, type, 0.065));
  }

  public startTrack(track: MusicTrack, seekRatio = 0) {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.currentTrack = track;
    this.isPlaying = true;

    if (track.isCustom && track.customUrl) {
      this.customAudioEl = new Audio(track.customUrl);
      this.customAudioEl.crossOrigin = 'anonymous';
      this.customAudioEl.loop = true;
      this.customSourceNode = ctx.createMediaElementSource(this.customAudioEl);
      this.customSourceNode.connect(this.masterGain);
      if (seekRatio > 0 && Number.isFinite(this.customAudioEl.duration)) {
        this.customAudioEl.currentTime = seekRatio * this.customAudioEl.duration;
      }
      void this.customAudioEl.play();
      return;
    }

    this.stepIndex = Math.floor(seekRatio * track.melody.length) % track.melody.length;
    this.chordIndex = Math.floor(this.stepIndex / 4) % track.chords.length;

    const scheduleNext = () => {
      if (!this.isPlaying || !this.currentTrack || this.currentTrack.id !== track.id) return;
      const step = track.melody[this.stepIndex % track.melody.length];
      const beatSec = 60 / track.bpm;
      const noteDur = step.beats * beatSec;

      this.playNote(step.note, noteDur * 0.95, track.wave, 0.16);
      // Subtle harmonic shimmer an octave above
      this.playNote(step.note * 2, noteDur * 0.5, 'sine', 0.03);

      if (this.stepIndex % 4 === 0) {
        const chord = track.chords[this.chordIndex % track.chords.length];
        this.playChord(chord, beatSec * 3.8, track.harmonyWave);
        this.chordIndex += 1;
      }

      this.stepIndex = (this.stepIndex + 1) % track.melody.length;
      this.schedulerTimer = window.setTimeout(scheduleNext, noteDur * 1000);
    };

    scheduleNext();
  }

  public seekCustomAudio(seconds: number) {
    if (this.customAudioEl && Number.isFinite(seconds)) {
      this.customAudioEl.currentTime = seconds;
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl = null;
    }
    if (this.customSourceNode) {
      try {
        this.customSourceNode.disconnect();
      } catch {
        // already disconnected
      }
      this.customSourceNode = null;
    }
  }

  // Celebratory sound effects
  public playCandleBlowSound() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.35);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.28;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.35);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }

  public playCelebrationFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playNote(freq, 0.75, 'triangle', 0.16);
      }, idx * 95);
    });
  }

  public playLanternChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playNote(783.99, 0.55, 'sine', 0.12);
    window.setTimeout(() => this.playNote(1046.5, 0.75, 'sine', 0.1), 110);
  }

  public playBalloonPopSound() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    // Crisp pop burst
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.08);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.1);

    // Joyful chime sparkle
    window.setTimeout(() => this.playNote(880, 0.25, 'sine', 0.09), 40);
    window.setTimeout(() => this.playNote(1174.66, 0.35, 'sine', 0.08), 95);
  }
}

export const audioEngine = new CelebrationAudioEngine();
