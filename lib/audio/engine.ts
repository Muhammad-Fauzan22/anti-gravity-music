import * as Tone from 'tone';

export class AudioEngine {
    private static instance: AudioEngine;
    private _transport: typeof Tone.Transport | null = null;
    private players: Map<string, Tone.Player> = new Map();
    private _synth: Tone.Synth | null = null;
    private reverb: Tone.Reverb | null = null;
    private delay: Tone.FeedbackDelay | null = null;
    private analyser: Tone.Analyser | null = null;
    public masterInput: Tone.Gain | null = null;

    private constructor() {
        // Only initialize Tone objects if in browser
        if (typeof window !== 'undefined') {
            try {
                this._transport = Tone.Transport;

                // Master Effects Chain
                // Signal Flow: Inputs -> masterInput -> Delay -> Reverb -> Analyser -> Destination
                this.masterInput = new Tone.Gain(1);

                this.reverb = new Tone.Reverb(2).toDestination();
                this.reverb.wet.value = 0.2;

                this.delay = new Tone.FeedbackDelay("8n", 0.5).connect(this.reverb);
                this.delay.wet.value = 0.1;

                // Connect Master Input to start of FX chain
                this.masterInput.connect(this.delay);

                this._synth = new Tone.Synth().connect(this.masterInput);

                this.analyser = new Tone.Analyser("waveform", 256);
                this.reverb.connect(this.analyser);

                // Setup global transport defaults
                this._transport.bpm.value = 120;
                this._transport.timeSignature = 4;
            } catch (e) {
                console.warn("Tone.js initialization failed (likely in CI/Build environment):", e);
            }
        }
    }

    static getInstance(): AudioEngine {
        if (!AudioEngine.instance) {
            AudioEngine.instance = new AudioEngine();
        }
        return AudioEngine.instance;
    }

    // ... existing getters ...
    public get transport() {
        return this._transport;
    }

    public get synth() {
        return this._synth;
    }

    async initialize() {
        if (typeof window === 'undefined') return;

        // Double check initialization
        if (!this._transport) {
            this._transport = Tone.Transport;

            this.masterInput = new Tone.Gain(1);
            this.reverb = new Tone.Reverb(2).toDestination();
            this.delay = new Tone.FeedbackDelay("8n", 0.5).connect(this.reverb);

            // Connect Master Input
            this.masterInput.connect(this.delay);
            this._synth = new Tone.Synth().connect(this.masterInput);

            this.analyser = new Tone.Analyser("waveform", 256);
            this.reverb.connect(this.analyser);

            this._transport.bpm.value = 120;
            this._transport.timeSignature = 4;
        }

        if (Tone.context.state !== 'running') {
            await Tone.start();
            console.log('Audio Context Started');
        }
    }

    public getAnalysisData(): Float32Array | null {
        if (!this.analyser) return null;
        return this.analyser.getValue() as Float32Array;
    }

    public connectToAnalyser(node: Tone.ToneAudioNode) {
        if (this.analyser) {
            node.connect(this.analyser);
        }
    }

    async play() {
        await this.initialize();
        this.transport?.start();
    }

    pause() {
        this.transport?.pause();
    }

    stop() {
        this.transport?.stop();
        if (this.transport) {
            this.transport.position = 0;
        }
    }

    // Load audio sample untuk testing
    async loadSample(url: string, id: string): Promise<Tone.Player> {
        if (typeof window === 'undefined') {
            return Promise.reject("Cannot load sample on server");
        }
        return new Promise((resolve, reject) => {
            const player = new Tone.Player({
                url,
                onload: () => {
                    console.log(`Sample ${id} loaded`);
                    resolve(player);
                },
                onerror: (e) => {
                    console.error(`Failed to load ${id}:`, e);
                    reject(e);
                }
            }).toDestination();
            this.players.set(id, player);
        });
    }

    // Play simple synth note untuk testing
    playTestNote(frequency = 440, duration = '8n') {
        if (typeof window === 'undefined' || !this.synth) return;

        // Ensure context is running before triggering
        if (Tone.context.state !== 'running') {
            Tone.start().then(() => {
                this.synth?.triggerAttackRelease(frequency, duration);
            });
        } else {
            this.synth.triggerAttackRelease(frequency, duration);
        }
    }

    // Setters for transport parameters
    setBpm(bpm: number) {
        if (this.transport) {
            this.transport.bpm.value = bpm;
        }
    }

    setVolume(volume: number) {
        if (typeof window !== 'undefined') {
            Tone.Destination.volume.value = volume;
        }
    }

    setReverbAmount(amount: number) {
        if (this.reverb) {
            // amount 0-100 -> 0-1
            this.reverb.wet.value = Math.min(Math.max(amount / 100, 0), 1);
        }
    }

    setDelayAmount(amount: number) {
        if (this.delay) {
            this.delay.wet.value = Math.min(Math.max(amount / 100, 0), 1);
        }
    }
}

export const audioEngine = AudioEngine.getInstance();
