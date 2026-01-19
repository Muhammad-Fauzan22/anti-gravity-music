'use client';

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Wand2, Download, History, Settings, Maximize, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function CoverArtPage() {
    const [prompt, setPrompt] = useState("Futuristic city skyline at sunset, neon blue and pink lights reflecting on wet pavement, cinematic composition, high detail, 8k render.");
    const [isGenerating, setIsGenerating] = useState(false);
    const [selectedRatio, setSelectedRatio] = useState("1:1");
    const [selectedStyle, setSelectedStyle] = useState("Cyberpunk");

    const generateArt = () => {
        setIsGenerating(true);
        // Simulate generation delay
        setTimeout(() => setIsGenerating(false), 3000);
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#050505]">
            <Navbar />

            <main className="flex-1 pt-24 pb-12 px-6 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8">

                {/* Left Panel: Creative Controls */}
                <div className="lg:w-1/3 space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                            Cover Art Studio
                        </h1>
                        <p className="text-gray-400 text-sm">Configure your generation parameters</p>
                    </div>

                    <GlassCard className="p-6 space-y-6 bg-[#0E121B] border-white/5">

                        {/* Prompt Input */}
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">Prompt Engineering</label>
                                <span className="text-xs text-blue-400 cursor-pointer flex items-center gap-1"><History size={12} /> History</span>
                            </div>
                            <textarea
                                className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-gray-200 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                            />
                            <Button variant="secondary" className="w-full text-xs h-8 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20">
                                <Wand2 className="mr-2 size-3" /> Inherit Mood from Track "Neon Nights"
                            </Button>
                        </div>

                        {/* Art Style */}
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">Art Style</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['Cyberpunk', 'Minimalist', 'Oil Painting', '3D Render', 'Abstract', 'Photoreal'].map((style) => (
                                    <button
                                        key={style}
                                        onClick={() => setSelectedStyle(style)}
                                        className={`text-xs py-2 px-3 rounded-lg border transition-all ${selectedStyle === style ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}`}
                                    >
                                        {style}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Aspect Ratio */}
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">Aspect Ratio</label>
                            <div className="flex items-center gap-4 bg-black/40 p-1 rounded-xl border border-white/10">
                                {['1:1', '9:16', '16:9'].map((ratio) => (
                                    <button
                                        key={ratio}
                                        onClick={() => setSelectedRatio(ratio)}
                                        className={`flex-1 py-3 rounded-lg text-xs font-medium transition-all flex flex-col items-center gap-1 ${selectedRatio === ratio ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                                    >
                                        <div className={`border-2 ${selectedRatio === ratio ? 'border-white' : 'border-gray-600'} rounded-sm ${ratio === '1:1' ? 'w-4 h-4' : ratio === '9:16' ? 'w-3 h-5' : 'w-5 h-3'}`}></div>
                                        {ratio}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className={`w-full font-bold relative overflow-hidden ${isGenerating ? 'bg-blue-800' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500'}`}
                            onClick={generateArt}
                            disabled={isGenerating}
                        >
                            {isGenerating ? (
                                <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Generating 8k...</span>
                            ) : (
                                <span className="flex items-center gap-2"><Settings className="size-4 animate-spin-slow" /> Generate Artwork</span>
                            )}
                        </Button>
                        <p className="text-[10px] text-center text-gray-500">Cost: 2 Credits • Est. time: 8s</p>

                    </GlassCard>
                </div>

                {/* Right Panel: Canvas / Preview */}
                <div className="lg:w-2/3 flex flex-col gap-6">
                    {/* Toolbar */}
                    <div className="flex justify-between items-center bg-[#0E121B] p-2 rounded-xl border border-white/5">
                        <div className="flex gap-2">
                            <div className="flex items-center gap-2 px-3 py-1 bg-black/40 rounded-lg border border-white/5">
                                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-400 hover:text-white"><span className="text-lg">-</span></Button>
                                <span className="text-xs font-mono text-blue-400">100%</span>
                                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-400 hover:text-white"><span className="text-lg">+</span></Button>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-white"><Maximize size={16} /></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-white"><Settings size={16} /></Button>
                        </div>
                    </div>

                    {/* Main Canvas */}
                    <div className="flex-1 min-h-[500px] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-[#080808] rounded-2xl border border-white/10 relative flex items-center justify-center overflow-hidden group">
                        {isGenerating ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-20">
                                <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
                                    <div className="h-full bg-blue-500 animate-progress"></div>
                                </div>
                                <p className="text-blue-400 font-mono text-sm animate-pulse">Diffusion Model Running...</p>
                            </div>
                        ) : null}

                        {/* Generated Image Result */}
                        <div className={`relative transition-all duration-1000 ${isGenerating ? 'scale-95 opacity-50 blur-sm' : 'scale-100 opacity-100 blur-0'}`}>
                            <div className="relative z-10 p-1 border border-white/20 bg-black/50 backdrop-blur-md rounded-sm shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1577009477083-d34e2a220c4c?q=80&w=1000&auto=format&fit=crop"
                                    alt="Result"
                                    className={`object-cover shadow-2xl ${selectedRatio === '1:1' ? 'w-[500px] h-[500px]' : selectedRatio === '9:16' ? 'w-[350px] h-[620px]' : 'w-[700px] h-[394px]'}`}
                                />
                            </div>
                            {/* Reflection Effect */}
                            <div className="absolute -bottom-20 left-0 right-0 h-20 bg-gradient-to-b from-blue-500/20 to-transparent blur-3xl opacity-50"></div>
                        </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="flex justify-between items-center p-6 bg-[#0E121B] rounded-2xl border border-white/5">
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-white">Finalize Artwork</span>
                            <span className="text-xs text-gray-500">PNG • 3000x3000px</span>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
                                <Download className="mr-2 size-4" /> Download
                            </Button>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                Attach to Track & Publish <ArrowRight className="ml-2 size-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Variations */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex justify-between">
                            <span>Variations</span>
                            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white">V4</span>
                        </h3>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className={`aspect-square rounded-lg overflow-hidden border cursor-pointer hover:border-blue-500 transition-all ${i === 1 ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-white/10'}`}>
                                    <img
                                        src={`https://source.unsplash.com/random/200x200?abstract,neon&sig=${i}`}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                        alt={`Var ${i}`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
