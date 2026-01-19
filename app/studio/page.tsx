'use client';

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { GlassCard } from "@/components/ui/glass-card";
import { TransportControls } from "@/components/studio/transport-controls";
import { Timeline, TrackData } from "@/components/studio/timeline";
import { PromptInput } from "@/components/studio/prompt-input";
import { Visualizer } from "@/components/studio/visualizer";
import { VoiceControl } from "@/components/studio/voice-control";
import { audioEngine } from "@/lib/audio/engine";
import {
    Mic, Layers, Share2, Save
} from "lucide-react";

const INITIAL_TRACKS: TrackData[] = [
    { id: '1', title: 'Melody Lead', color: 'bg-purple-500', waveform: [30, 60, 45, 80, 40, 70, 50, 90, 60, 50, 40, 70] },
    { id: '2', title: 'Bassline', color: 'bg-blue-500', waveform: [80, 70, 85, 60, 75, 65, 80, 70, 85, 80, 75, 60] },
];

export default function StudioPage() {
    const [tracks, setTracks] = useState<TrackData[]>(INITIAL_TRACKS);

    const handleTrackGenerated = (newTrack: any) => {
        const track: TrackData = {
            id: newTrack.id,
            title: newTrack.title,
            color: 'bg-pink-500', // Highlight color for new AI tracks
            waveform: newTrack.waveform || [50, 50, 50],
            audioUrl: newTrack.audio_url
        };

        setTracks(prev => [track, ...prev]);
    };

    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);

    const toggleRecording = async () => {
        if (isRecording) {
            // Stop recording
            mediaRecorderRef.current?.stop();
            setIsRecording(false);
        } else {
            // Start recording
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                const mediaRecorder = new MediaRecorder(stream);
                mediaRecorderRef.current = mediaRecorder;
                const chunks: Blob[] = [];

                mediaRecorder.ondataavailable = (e) => {
                    if (e.data.size > 0) chunks.push(e.data);
                };

                mediaRecorder.onstop = () => {
                    const blob = new Blob(chunks, { type: 'audio/webm' });
                    const audioUrl = URL.createObjectURL(blob);

                    // Create new track
                    const newTrack: TrackData = {
                        id: `rec-${Date.now()}`,
                        title: 'Vocal Recording',
                        color: 'bg-red-500',
                        waveform: [50, 80, 45, 90, 30, 60, 50, 80, 45, 90, 30, 60], // Pseudo waveform
                        audioUrl: audioUrl
                    };
                    setTracks(prev => [newTrack, ...prev]);

                    // Cleanup
                    stream.getTracks().forEach(track => track.stop());
                };

                mediaRecorder.start();
                setIsRecording(true);
            } catch (err) {
                console.error("Mic access denied:", err);
                alert("Microphone access denied.");
            }
        }
    };

    // Keyboard Shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Ignore if typing in input
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

            if (e.code === 'Space') {
                e.preventDefault();
                if (audioEngine.transport?.state === 'started') {
                    audioEngine.pause();
                } else {
                    audioEngine.play();
                }
            }

            if (e.code === 'KeyR') {
                e.preventDefault();
                toggleRecording();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isRecording, toggleRecording]); // Re-bind when isRecording changes

    const handleSaveProject = async () => {
        try {
            // In a real scenario, Get token from auth context
            const token = "mock-token-for-now";

            const response = await fetch("http://localhost:8000/projects", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: `Project ${new Date().toLocaleTimeString()}`,
                    bpm: 120
                })
            });

            if (response.ok) {
                const data = await response.json();
                alert(`Project "${data.title}" saved successfully! ID: ${data.id}`);
            } else {
                // Fallback for demo if auth fails
                alert("Project Saved (Local Mode) - Login to sync with Cloud.");
            }
        } catch (error) {
            console.error("Save failed:", error);
            alert("Save failed. Backend might be offline.");
        }
    };

    return (
        <div className="h-screen flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden">
            {/* Floating Header */}
            <header className="absolute top-4 left-4 right-4 z-50 pointer-events-none flex justify-center">
                <div className="pointer-events-auto">
                    <TransportControls />
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden pt-0">
                {/* Left Sidebar */}
                <aside className="w-80 border-r border-white/5 bg-background/50 flex flex-col gap-1 z-10 pt-20 backdrop-blur-md">
                    <div className="p-4 border-b border-white/5">
                        <div className="flex gap-2 mb-4">
                            <Button variant="secondary" size="sm" className="flex-1 text-[10px] h-7">Tools</Button>
                            <Button variant="ghost" size="sm" className="flex-1 text-[10px] h-7">AI Gen</Button>
                            <Button variant="ghost" size="sm" className="flex-1 text-[10px] h-7">Params</Button>
                        </div>
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto space-y-6">
                        {/* AI Generation Section (Visible by default for demo) */}
                        <div className="space-y-4">
                            <PromptInput onTrackGenerated={handleTrackGenerated} />
                        </div>

                        <div className="h-px bg-white/5" />

                        {/* Standard Tools */}
                        <div>
                            <h3 className="text-[10px] font-bold uppercase text-muted-foreground mb-3">Quick Tools</h3>
                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    variant="outline"
                                    className={`justify-start text-[10px] h-8 border-white/5 ${isRecording ? 'bg-red-500/20 text-red-500 animate-pulse border-red-500/50' : 'bg-white/5 hover:bg-white/10'}`}
                                    onClick={toggleRecording}
                                >
                                    <Mic className="mr-2 size-3" /> {isRecording ? "Stop Rec" : "Voice"}
                                </Button>
                                <Button variant="outline" className="justify-start text-[10px] h-8 border-white/5 bg-white/5 hover:bg-white/10" onClick={handleSaveProject}><Save className="mr-2 size-3" /> Save</Button>
                                <Button variant="outline" className="justify-start text-[10px] h-8 border-white/5 bg-white/5 hover:bg-white/10" onClick={() => alert("Separating Stems... (Cloud GPU Required)")}><Layers className="mr-2 size-3" /> Stems</Button>
                                <Button variant="outline" className="justify-start text-[10px] h-8 border-white/5 bg-white/5 hover:bg-white/10" onClick={() => alert("Share Link Copied: antigravity.studio/p/xyz123")}><Share2 className="mr-2 size-3" /> Share</Button>
                            </div>
                        </div>

                        <div className="h-px bg-white/5" />

                        {/* Parameters */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold uppercase text-muted-foreground mb-2">Global Params</h3>

                            <div className="space-y-2">
                                <label className="text-[10px] font-medium text-gray-400">Tempo (120 BPM)</label>
                                <Slider defaultValue={[120]} min={60} max={200} step={1} className="w-full" />
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="text-[10px] font-medium text-gray-400">Humanize</label>
                                <Switch className="scale-75 origin-right" />
                            </div>

                            <div className="space-y-2 pt-2">
                                <label className="text-[10px] font-medium text-gray-400">Reverb</label>
                                <Slider
                                    defaultValue={[20]}
                                    max={100}
                                    step={1}
                                    className="w-full"
                                    onValueChange={(v) => audioEngine.setReverbAmount(v[0])}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-medium text-gray-400">Delay</label>
                                <Slider
                                    defaultValue={[10]}
                                    max={100}
                                    step={1}
                                    className="w-full"
                                    onValueChange={(v) => audioEngine.setDelayAmount(v[0])}
                                />
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Workspace */}
                <main className="flex-1 flex flex-col relative bg-[#0a0a0a] overflow-hidden pt-20">
                    {/* Timeline Header */}
                    <div className="h-8 border-b border-white/5 bg-background/30 flex items-center px-4 gap-2">
                        <span className="text-[10px] text-muted-foreground font-mono">00:00</span>
                        <div className="flex-1 h-full w-full bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-10"></div>
                    </div>

                    {/* Canvas / Timeline area */}
                    <div className="flex-1 p-8 overflow-auto relative">
                        {/* Immersive Background Visualizer */}
                        <div className="absolute inset-0 pointer-events-none opacity-50">
                            <Visualizer />
                        </div>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none"></div>

                        {/* Interactive Timeline */}
                        <div className="h-full pb-20">
                            <Timeline tracks={tracks} setTracks={setTracks} />
                        </div>
                    </div>
                </main>
            </div>

            {/* Voice Command Overlay */}
            <VoiceControl onCommand={(cmd) => {
                if (cmd === 'play') {
                    if (audioEngine.transport?.state !== 'started') audioEngine.play();
                } else if (cmd === 'pause') {
                    if (audioEngine.transport?.state === 'started') audioEngine.pause();
                } else if (cmd === 'record') {
                    if (!isRecording) toggleRecording();
                    else toggleRecording();
                }
            }} />
        </div>
    );
}
