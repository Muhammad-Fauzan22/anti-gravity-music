'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Volume2, Trash2, Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';

import { audioEngine } from '@/lib/audio/engine';

interface TimelineTrackProps {
    id: string;
    title: string;
    color: string;
    waveform?: number[];
    audioUrl?: string; // New prop
    pan?: number;
}

export function TimelineTrack({ id, title, color, waveform, audioUrl, pan = 0 }: TimelineTrackProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const [isPlaying, setIsPlaying] = useState(false);
    const playerRef = useRef<Tone.Player | null>(null);
    const pannerRef = useRef<Tone.Panner | null>(null);

    useEffect(() => {
        if (audioUrl && typeof window !== 'undefined') {
            const initAudio = async () => {
                await Tone.start();

                // Create Panner
                const panner = new Tone.Panner(pan);
                if (audioEngine.masterInput) {
                    panner.connect(audioEngine.masterInput);
                } else {
                    panner.toDestination();
                }
                pannerRef.current = panner;

                // Create Player
                const player = new Tone.Player({
                    url: audioUrl,
                    onload: () => console.log(`Track ${id} loaded`),
                    onstop: () => setIsPlaying(false)
                }).connect(panner);

                playerRef.current = player;
            }
            initAudio();
        }

        return () => {
            playerRef.current?.dispose();
            pannerRef.current?.dispose();
        };
    }, [audioUrl]);

    // Handle Pan updates
    useEffect(() => {
        if (pannerRef.current) {
            pannerRef.current.pan.rampTo(pan, 0.1);
        }
    }, [pan]);

    const togglePlay = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!playerRef.current) return;
        await Tone.start();

        if (isPlaying) {
            playerRef.current.stop();
            setIsPlaying(false);
        } else {
            // Stop logic could be global here but let's keep it simple
            playerRef.current.start();
            setIsPlaying(true);
        }
    };

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 50 : 'auto',
        position: 'relative' as const,
    };

    return (
        <div ref={setNodeRef} style={style}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.01 }}
                className={`flex items-center gap-4 p-4 rounded-xl ${color} bg-opacity-10 border border-white/10 backdrop-blur-sm hover:backdrop-blur-md transition-all custom-track-gradient`}
            >
                {/* Drag Handle */}
                <div
                    className="cursor-grab active:cursor-grabbing p-2 rounded-lg hover:bg-white/5"
                    {...attributes}
                    {...listeners}
                >
                    <GripVertical className="h-5 w-5 text-gray-400" />
                </div>

                {/* Track Info */}
                <div className="flex-1 min-w-[120px]">
                    <h4 className="font-medium text-white truncate">{title}</h4>
                    <p className="text-xs text-gray-400">Audio Track • {audioUrl ? 'Generated' : 'Demo'}</p>
                </div>

                {/* Piano Roll Visualization (Pro UI) */}
                <div className="flex-[3] h-12 relative overflow-hidden bg-black/20 rounded-lg mx-4 border border-white/5 opacity-80 group-hover:opacity-100 transition-opacity">
                    {/* Grid Background */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-20"></div>

                    {/* Simulated MIDI Notes */}
                    <div className="absolute inset-0 flex items-center">
                        {waveform?.map((height, i) => (
                            <div
                                key={i}
                                className={`absolute h-2 rounded-sm shadow-sm ${isPlaying ? 'bg-white' : 'bg-current'} ${color.replace('bg-', 'text-')}`}
                                style={{
                                    left: `${(i / waveform.length) * 100}%`,
                                    width: `${90 / waveform.length}%`,
                                    top: `${100 - height}%`, // Map waveform height to vertical position (pitch)
                                    opacity: 0.8
                                }}
                            />
                        ))}
                        {/* Add some "sustained" notes for visual variety */}
                        {waveform?.filter((_, i) => i % 3 === 0).map((height, i) => (
                            <div
                                key={`sus-${i}`}
                                className={`absolute h-2 rounded-sm shadow-sm ${color.replace('bg-', 'bg-')}`}
                                style={{
                                    left: `${(i / waveform.length) * 100}%`,
                                    width: `${(250 / waveform.length)}%`, // Longer notes
                                    top: `${Math.min(100 - height + 20, 80)}%`,
                                    opacity: 0.4
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={togglePlay}
                        className="p-2 hover:bg-white/5 rounded-lg text-gray-300 hover:text-white"
                        title={audioUrl ? "Play Preview" : "No Audio URL"}
                    >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                    <button className="p-2 hover:bg-red-500/10 text-red-400 rounded-lg">
                        <Trash2 className="h-4 w-4" />
                    </button>
                    {/* Pan Control */}
                    <div className="flex flex-col items-center w-12 gap-1">
                        <span className="text-[8px] text-gray-400 font-mono">PAN</span>
                        <input
                            type="range"
                            min="-1"
                            max="1"
                            step="0.1"
                            defaultValue={pan}
                            className="w-10 h-1 accent-blue-500 bg-white/10 rounded-full appearance-none cursor-pointer"
                            onChange={(e) => {
                                // Logic to update panner would go here
                                // For now just visual
                            }}
                            title="Spatial Pan"
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
