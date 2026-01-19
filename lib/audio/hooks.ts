'use client';

import { useState, useEffect, useCallback } from 'react';
import * as Tone from 'tone';
import { audioEngine } from './engine';

export function useAudioEngine() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [bpm, setBpm] = useState(120);

    useEffect(() => {
        // Check initial state
        setIsPlaying(Tone.Transport.state === 'started');
        setBpm(Tone.Transport.bpm.value);

        // Sync loop for UI updates
        const interval = setInterval(() => {
            if (Tone.Transport.state === 'started') {
                setCurrentTime(Tone.Transport.seconds);
            }
        }, 50); // ~20fps for UI updates is sufficient

        return () => clearInterval(interval);
    }, []);

    const play = useCallback(async () => {
        await audioEngine.play();
        setIsPlaying(true);
    }, []);

    const pause = useCallback(() => {
        audioEngine.pause();
        setIsPlaying(false);
    }, []);

    const stop = useCallback(() => {
        audioEngine.stop();
        setIsPlaying(false);
        setCurrentTime(0);
    }, []);

    const updateBpm = useCallback((newBpm: number) => {
        audioEngine.setBpm(newBpm);
        setBpm(newBpm);
    }, []);

    const playTestNote = useCallback((freq?: number, dur?: string) => {
        audioEngine.playTestNote(freq, dur);
    }, []);

    return {
        isPlaying,
        currentTime,
        bpm,
        play,
        pause,
        stop,
        setBpm: updateBpm,
        playTestNote
    };
}
