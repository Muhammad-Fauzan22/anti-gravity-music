'use client';

import { useState } from 'react';
import { Play, Pause, Square, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAudioEngine } from '@/lib/audio/hooks';
import { Slider } from '@/components/ui/slider';
import * as Tone from 'tone';

export function TransportControls() {
    const { isPlaying, play, pause, stop, playTestNote, bpm } = useAudioEngine();
    const [volume, setVolume] = useState(0.7);

    const handlePlayTest = () => {
        // Play C major chord untuk testing
        playTestNote(261.63, '8n'); // C4
        setTimeout(() => playTestNote(329.63, '8n'), 100); // E4
        setTimeout(() => playTestNote(392.00, '8n'), 200); // G4
    };

    const handleVolumeChange = (value: number[]) => {
        const newVolume = value[0] / 100;
        setVolume(newVolume);
        // Convert 0-1 to decibels (-60 to 0) roughly
        // Or use Tone's decibel scale directly if needed
        // Simple approximation:
        const db = newVolume === 0 ? -Infinity : 20 * Math.log10(newVolume);
        Tone.Destination.volume.value = db;
    };

    return (
        <div className="flex items-center gap-4 bg-background/20 backdrop-blur-xl rounded-2xl border border-white/10 p-2 md:p-0 md:border-none md:bg-transparent md:backdrop-filter-none">
            {/* Transport Buttons */}
            <div className="flex items-center gap-2">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={isPlaying ? pause : play}
                    className="rounded-full w-12 h-12 hover:scale-105 transition-transform bg-primary text-white hover:bg-primary/90 shadow-[0_0_20px_rgba(182,19,236,0.3)] border-none"
                >
                    {isPlaying ? (
                        <Pause className="h-5 w-5 fill-current" />
                    ) : (
                        <Play className="h-5 w-5 ml-0.5 fill-current" />
                    )}
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={stop}
                    className="rounded-full w-10 h-10 hover:bg-white/10 text-muted-foreground hover:text-white"
                >
                    <Square className="h-4 w-4 fill-current" />
                </Button>

                {/* Test Button - Hapus nanti */}
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePlayTest}
                    className="ml-2 text-xs border-white/10 bg-white/5 hover:bg-white/10 h-8 hidden md:flex"
                >
                    Test
                </Button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2 flex-1 w-24 md:w-32 hidden sm:flex">
                <Volume2 className="h-4 w-4 text-muted-foreground" />
                <Slider
                    value={[volume * 100]}
                    onValueChange={handleVolumeChange}
                    max={100}
                    step={1}
                    className="flex-1"
                />
            </div>

            {/* BPM Display */}
            <div className="text-xs px-3 py-1 bg-white/5 rounded-lg border border-white/5 font-mono text-muted-foreground hidden sm:block">
                <span className="font-bold text-primary">{Math.round(bpm)}</span> BPM
            </div>
        </div>
    );
}
