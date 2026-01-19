'use client';

import { useState } from 'react';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTIONS = [
    "Lo-fi beats to study to",
    "Epic cinematic orchestral",
    "Synthwave sunset drive",
    "Jazz cafe midnight mood",
    "Ambient space exploration",
    "Energetic rock anthem",
];

interface PromptInputProps {
    onTrackGenerated?: (track: any) => void;
}

export function PromptInput({ onTrackGenerated }: PromptInputProps) {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [selectedGenre, setSelectedGenre] = useState('lo-fi');
    const [lastGenerated, setLastGenerated] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isGenerating) return;

        setIsGenerating(true);
        setLastGenerated(null);

        try {
            // 1. Start Task
            const response = await fetch('http://localhost:8000/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text: prompt,
                    duration: 10,
                    genre: selectedGenre,
                    bpm: 120,
                }),
            });

            const { task_id } = await response.json();
            console.log('Task started:', task_id);

            // 2. Poll Status
            const pollInterval = setInterval(async () => {
                try {
                    const statusRes = await fetch(`http://localhost:8000/tasks/${task_id}`);
                    const statusData = await statusRes.json();

                    console.log('Task status:', statusData.status);

                    if (statusData.status === 'completed') {
                        clearInterval(pollInterval);
                        setLastGenerated(statusData.result);
                        if (onTrackGenerated) onTrackGenerated(statusData.result);
                        setIsGenerating(false);
                        setPrompt('');
                    } else if (statusData.status === 'failed') {
                        clearInterval(pollInterval);
                        console.error("Generation failed:", statusData.error);
                        setIsGenerating(false);
                        setLastGenerated({ title: "Error: " + statusData.error });
                    }
                } catch (pollingError) {
                    console.error("Polling error", pollingError);
                    clearInterval(pollInterval);
                    setIsGenerating(false);
                }
            }, 1000);

        } catch (error) {
            console.error('Initial request failed:', error);
            setIsGenerating(false);

            // Fallback Demo
            setTimeout(() => {
                const mockData = {
                    title: "Demo (Offline)",
                    id: "demo-" + Math.random().toString(36).substr(2, 9),
                    audio_url: "",
                    waveform: [30, 50, 70, 40, 60]
                };
                setLastGenerated(mockData);
                if (onTrackGenerated) onTrackGenerated(mockData);
            }, 1000);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-yellow-400" />
                <h3 className="font-semibold text-sm">AI Music Generator (Real)</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                    <Input
                        type="text"
                        placeholder="Describe your music..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isGenerating}
                        className="pr-10 bg-white/5 border-white/10"
                    />
                    <Button
                        type="submit"
                        size="icon"
                        disabled={!prompt.trim() || isGenerating}
                        className="absolute right-1 top-1 h-7 w-7 bg-primary hover:bg-primary/90"
                    >
                        {isGenerating ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                            <Send className="h-3 w-3" />
                        )}
                    </Button>
                </div>

                {/* Genre Selector */}
                <div className="flex flex-wrap gap-2">
                    {['lo-fi', 'synthwave', 'orchestral', 'jazz', 'ambient'].map((genre) => (
                        <button
                            key={genre}
                            type="button"
                            onClick={() => setSelectedGenre(genre)}
                            className={`px-3 py-1.5 text-[10px] rounded-full transition-all border border-transparent ${selectedGenre === genre
                                    ? 'bg-primary/20 border-primary text-primary'
                                    : 'bg-white/5 hover:bg-white/10 text-muted-foreground'
                                }`}
                        >
                            {genre}
                        </button>
                    ))}
                </div>
            </form>

            {/* Suggestions */}
            {!isGenerating && !lastGenerated && (
                <div className="space-y-2">
                    <p className="text-[10px] text-muted-foreground">Try these prompts:</p>
                    <div className="flex flex-wrap gap-2">
                        {SUGGESTIONS.map((suggestion) => (
                            <button
                                key={suggestion}
                                type="button"
                                onClick={() => setPrompt(suggestion)}
                                className="px-2 py-1 text-[10px] bg-white/5 hover:bg-white/10 rounded-md transition-colors text-left"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Generation Status */}
            <AnimatePresence>
                {isGenerating && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            <div className="flex-1">
                                <p className="text-xs font-semibold text-primary">Generating...</p>
                                <p className="text-[10px] text-muted-foreground">Synthesizing audio (this takes ~10s)...</p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {lastGenerated && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="flex items-center gap-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                            <Sparkles className="h-4 w-4 text-green-400" />
                            <div className="flex-1">
                                <p className="text-xs font-semibold text-green-400">Success!</p>
                                <p className="text-[10px] text-muted-foreground">{lastGenerated.title}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
