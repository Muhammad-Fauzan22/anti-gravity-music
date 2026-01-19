'use client';

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Play, Heart, MessageSquare, Share2, Globe, TrendingUp, Pause } from "lucide-react";
import { useState } from "react";
import { audioEngine } from "@/lib/audio/engine";

export default function ExplorePage() {
    const [playingId, setPlayingId] = useState<number | null>(null);

    const togglePlay = (id: number) => {
        if (playingId === id) {
            setPlayingId(null);
            audioEngine.stop(); // Stop transport or just nothing for test note
        } else {
            setPlayingId(id);
            // Play a random test melody based on ID to simulate different tracks
            const notes = ["C4", "E4", "G4", "A4", "B4", "D5"];
            const note = notes[id % notes.length];
            audioEngine.playTestNote(440 + (id * 50), "2n"); // Simple feedback
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 pt-24 pb-12 px-6 max-w-7xl mx-auto w-full">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 relative">
                    {/* Ambient Glow */}
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative">
                        <h1 className="text-4xl font-bold text-white mb-2">Community Hub</h1>
                        <p className="text-muted-foreground">Discover what the world is creating with Sonic AI.</p>
                    </div>

                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input placeholder="Search tracks, prompts, or artists..." className="pl-10 rounded-xl bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:bg-white/10 transition-colors" />
                    </div>
                </div>

                {/* Trending Section */}
                <div className="mb-12">
                    <div className="flex items-center gap-2 mb-6 text-primary">
                        <TrendingUp className="size-5" />
                        <h2 className="text-xl font-bold text-white">Trending Now</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <GlassCard key={i} className="group p-4 relative overflow-hidden bg-background/40 hover:bg-background/60 transition-colors border-white/5">
                                <div className="aspect-square rounded-xl bg-gradient-to-br from-gray-800 to-black mb-4 relative overflow-hidden group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-shadow">
                                    {/* Placeholder visual */}
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                                    <div className={`absolute inset-0 bg-gradient-to-tr opacity-30 ${i % 2 === 0 ? 'from-primary to-transparent' : 'from-secondary to-transparent'}`}></div>

                                    <div className={`absolute inset-0 flex items-center justify-center transition-opacity ${playingId === i ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} bg-black/40 backdrop-blur-sm`}>
                                        <Button
                                            size="icon"
                                            className="rounded-full bg-primary text-white size-12 shadow-lg scale-90 hover:scale-100 transition-transform"
                                            onClick={() => togglePlay(i)}
                                        >
                                            {playingId === i ? <Pause className="size-5" /> : <Play className="ml-1 size-5" />}
                                        </Button>
                                    </div>
                                </div>

                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-white truncate max-w-[120px]">Neon Dreams v{i}</h3>
                                        <p className="text-xs text-muted-foreground">by @creator_{i}</p>
                                    </div>
                                    <div className="text-[10px] font-bold px-2 py-1 rounded-full bg-white/5 border border-white/5 text-white/60">
                                        {i % 2 === 0 ? 'Synthwave' : 'Ambient'}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 mt-3 text-white/40 text-xs font-medium">
                                    <span className="flex items-center gap-1 hover:text-red-400 cursor-pointer transition-colors"><Heart className="size-3" /> 1.2k</span>
                                    <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"><MessageSquare className="size-3" /> 45</span>
                                    <span className="ml-auto hover:text-primary cursor-pointer transition-colors"><Share2 className="size-3" /></span>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </div>

                {/* World Map Placeholder */}
                <section className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/5 p-8 md:p-12 mb-12">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-md">
                            <div className="flex items-center gap-2 mb-4 text-secondary">
                                <Globe className="size-5" />
                                <span className="text-sm font-bold uppercase tracking-wider">Global Sound Map</span>
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-4">Listen to the world.</h2>
                            <p className="text-muted-foreground mb-6">Explore AI-generated soundscapes from creators around the globe. Filter by region, language, or local instruments.</p>
                            <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">Explore Map</Button>
                        </div>

                        <div className="w-full md:w-1/2 aspect-video rounded-xl bg-black/40 border border-white/10 flex items-center justify-center relative overflow-hidden group cursor-pointer hover:border-primary/30 transition-colors">
                            <span className="text-white/20 font-display text-4xl font-bold select-none group-hover:text-primary/20 transition-colors">MAP VISUALIZATION</span>
                            {/* Dots representing users */}
                            {[...Array(10)].map((_, i) => (
                                <div key={i} className="absolute size-2 rounded-full bg-primary/60 animate-pulse" style={{ top: `${Math.random() * 80 + 10}%`, left: `${Math.random() * 80 + 10}%`, animationDelay: `${Math.random()}s` }}></div>
                            ))}
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
