'use client';

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Trophy, Flame, Clock, Music, Headphones, ArrowRight } from "lucide-react";

export default function RemixWarsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 pt-24 pb-12 px-6 max-w-7xl mx-auto w-full">
                {/* Hero Section - Challenge of the Week */}
                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-indigo-900 via-black to-purple-900 p-8 md:p-12 mb-12">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/30 flex items-center gap-1">
                                    <Clock className="size-3" /> LIVE CHALLENGE
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tighter">
                                Week 42: <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Cyber-Funk</span> Odyssey
                            </h1>
                            <p className="text-xl text-gray-300 mb-8 max-w-lg">
                                Create a 30s track using the provided bassline constraints. Best drop wins the Golden Sampler.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <div className="flex flex-col items-center bg-black/40 px-6 py-3 rounded-xl border border-white/10">
                                    <span className="text-2xl font-bold text-white">02</span>
                                    <span className="text-[10px] uppercase text-gray-500">Days</span>
                                </div>
                                <div className="flex flex-col items-center bg-black/40 px-6 py-3 rounded-xl border border-white/10">
                                    <span className="text-2xl font-bold text-white">14</span>
                                    <span className="text-[10px] uppercase text-gray-500">Hours</span>
                                </div>
                                <div className="flex flex-col items-center bg-black/40 px-6 py-3 rounded-xl border border-white/10">
                                    <span className="text-2xl font-bold text-white">35</span>
                                    <span className="text-[10px] uppercase text-gray-500">Mins</span>
                                </div>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8">
                                    <Flame className="mr-2 size-5" /> Join Challenge
                                </Button>
                                <Button size="lg" variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-full">
                                    Download Stems
                                </Button>
                            </div>
                        </div>

                        {/* Visual / 3D Element Placeholder */}
                        <div className="hidden md:block w-96 h-96 relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full animate-pulse"></div>
                            <img
                                src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1000&auto=format&fit=crop"
                                alt="Cyber Funk"
                                className="relative z-10 w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl opacity-80 mix-blend-screen"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Active Constraints */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 mb-4">
                            <h2 className="text-xl font-bold text-white">Active Constraints</h2>
                        </div>
                        <GlassCard className="p-6 bg-[#0E121B] border-white/5 space-y-4">
                            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                <span className="text-gray-400 text-sm">BPM</span>
                                <span className="text-white font-mono font-bold">120 - 128</span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                <span className="text-gray-400 text-sm">Key</span>
                                <span className="text-white font-mono font-bold">C Minor</span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                <span className="text-gray-400 text-sm">Mood</span>
                                <div className="flex gap-2">
                                    <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-1 rounded">Aggressive</span>
                                    <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded">Tech</span>
                                </div>
                            </div>
                            <div className="pt-2">
                                <p className="text-xs text-gray-500 mb-2">Required Sample</p>
                                <div className="bg-white/5 p-3 rounded-lg flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-colors">
                                    <div className="size-8 rounded bg-blue-500 flex items-center justify-center">
                                        <Music className="size-4 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white">Kick_808_Cyber.wav</p>
                                        <p className="text-[10px] text-gray-400">2.4 MB • WAV</p>
                                    </div>
                                    <ArrowRight className="size-4 text-gray-500" />
                                </div>
                            </div>
                        </GlassCard>

                        {/* Trending */}
                        <div className="flex items-center gap-2 mb-4 pt-4">
                            <h2 className="text-xl font-bold text-white">Trending</h2>
                            <Button variant="link" className="ml-auto text-xs text-blue-400">View All</Button>
                        </div>
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                                    <div className="size-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Headphones className="size-5 text-white" />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <h4 className="text-sm font-bold text-white truncate">Neuro Bass Vol.{i}</h4>
                                        <p className="text-xs text-gray-400">1.2k Downloads</p>
                                    </div>
                                    <span className="text-xs font-bold text-green-400">+12%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Remix Feed (Center) */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white">Remix Feed</h2>
                            <div className="flex gap-2">
                                <Button size="sm" variant="secondary" className="h-7 text-xs bg-white/10 text-white">Hot</Button>
                                <Button size="sm" variant="ghost" className="h-7 text-xs text-gray-400">Newest</Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <GlassCard key={i} className="p-0 overflow-hidden group">
                                    <div className="p-4 flex gap-4">
                                        <div className="size-24 rounded-lg bg-gray-800 relative overflow-hidden shrink-0">
                                            <div className={`absolute inset-0 bg-gradient-to-br ${i === 1 ? 'from-orange-500 to-pink-500' : i === 2 ? 'from-cyan-500 to-blue-600' : 'from-green-500 to-emerald-700'} opacity-50`}></div>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <Button size="icon" className="rounded-full bg-white/20 hover:bg-white text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                                                    <ArrowRight className="size-5 text-black" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-bold text-lg text-white truncate">Neon Nights (V2)</h3>
                                                    <p className="text-sm text-gray-400 flex items-center gap-1">
                                                        <span className="size-4 rounded-full bg-gray-600 inline-block"></span> @SynthKing
                                                    </p>
                                                </div>
                                                <span className="text-xs text-gray-500">{i}h ago</span>
                                            </div>

                                            <div className="mt-4 flex items-end gap-1 h-8">
                                                {[40, 60, 30, 80, 50, 90, 40, 60, 80, 50, 30, 70, 40, 60].map((h, idx) => (
                                                    <div key={idx} className={`flex-1 rounded-sm ${i === 1 ? 'bg-orange-500' : 'bg-cyan-500'} opacity-60`} style={{ height: `${h}%` }}></div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-white/5 p-3 flex justify-between items-center text-xs text-gray-400">
                                        <div className="flex gap-4">
                                            <span className="hover:text-white cursor-pointer">❤️ 124</span>
                                            <span className="hover:text-white cursor-pointer">💬 18</span>
                                        </div>
                                        <Button size="sm" variant="ghost" className="h-6 text-xs hover:text-white hover:bg-white/10 gap-1">
                                            Remix This
                                        </Button>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </div>

                    {/* Leaderboard */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white">Leaderboard</h2>
                            <span className="text-xs text-gray-500 uppercase">Global</span>
                        </div>
                        <GlassCard className="divide-y divide-white/5">
                            {[
                                { rank: 1, name: "@SynthKing", xp: "12,400 XP", change: "up" },
                                { rank: 2, name: "@AudioWiz", xp: "11,200 XP", change: "down" },
                                { rank: 3, name: "@BeatBot", xp: "10,500 XP", change: "same" },
                                { rank: 4, name: "@BassDrop", xp: "9,800 XP", change: "up" },
                                { rank: 5, name: "@LoFiGirl", xp: "9,200 XP", change: "up" }
                            ].map((user) => (
                                <div key={user.rank} className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer">
                                    <span className={`font-bold w-6 text-center ${user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-gray-300' : user.rank === 3 ? 'text-orange-400' : 'text-gray-600'}`}>
                                        {user.rank}
                                    </span>
                                    <div className="size-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600"></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-white">{user.name}</p>
                                        <p className="text-[10px] text-gray-500">{user.xp}</p>
                                    </div>
                                    <div className="text-xs font-bold">
                                        {user.change === 'up' && <span className="text-green-500">🔥 15</span>}
                                        {user.change === 'down' && <span className="text-red-500">🔻 8</span>}
                                        {user.change === 'same' && <span className="text-gray-500">--</span>}
                                    </div>
                                </div>
                            ))}
                            <div className="p-3 text-center">
                                <Button variant="link" className="text-xs text-blue-400">View Full Ranking</Button>
                            </div>
                        </GlassCard>

                        {/* Pro Promo */}
                        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                            <Trophy className="mx-auto size-8 text-yellow-300 mb-2 relative z-10" />
                            <h3 className="text-lg font-bold text-white relative z-10">Pro Membership</h3>
                            <p className="text-xs text-indigo-100 mb-4 relative z-10">Unlock unlimited uploads and advanced analytics.</p>
                            <Button className="w-full bg-white text-indigo-700 hover:bg-indigo-50 relative z-10 font-bold">Upgrade Now</Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
