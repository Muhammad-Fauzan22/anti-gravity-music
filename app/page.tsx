import { Navbar } from "@/components/layout/navbar";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/layout/footer";
import { Sparkles, ArrowRight, Music, Layers, Mic, Piano } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col pt-16">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center px-6 py-24 md:py-32 lg:py-40 max-w-7xl mx-auto w-full text-center">
          {/* Ambient Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>

          <div className="flex flex-col gap-6 max-w-4xl z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 w-fit mx-auto animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-medium text-primary uppercase tracking-wider">v2.0 Model Live</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 text-glow">
              Turn imagination <br className="hidden md:block" /> into audio.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground font-normal leading-relaxed max-w-2xl mx-auto font-body">
              The most advanced AI music engine. Generate studio-quality tracks, stems, and vocals from simple text prompts.
            </p>

            <div className="mt-8 w-full max-w-xl mx-auto group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center p-1 rounded-2xl bg-black/40 border border-white/10 focus-within:border-primary/50 backdrop-blur-xl">
                <div className="pl-4 text-white/40">
                  <Sparkles className="size-5" />
                </div>
                <Input
                  className="w-full bg-transparent border-none text-white placeholder:text-white/30 focus-visible:ring-0 focus-visible:ring-offset-0 px-4 py-3 md:py-4 text-base md:text-lg font-body h-auto"
                  placeholder="Describe the song you want to hear..."
                />
                <Button size="lg" className="rounded-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(182,19,236,0.4)]">
                  Generate <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-6 py-24 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GlassCard className="col-span-1 lg:col-span-2 row-span-2 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-white/5 text-primary"><Layers className="size-6" /></div>
                  <h3 className="text-2xl font-bold text-white">Stem Separation</h3>
                </div>
                <p className="text-muted-foreground mb-8">Isolate vocals, drums, bass, and other instruments from any mixed track instantly.</p>
                <div className="mt-auto h-32 bg-white/5 rounded-xl border border-white/5 w-full"></div>
              </div>
            </GlassCard>

            <GlassCard className="col-span-1 relative group">
              <Mic className="size-8 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Vocal Cloning</h3>
              <p className="text-sm text-muted-foreground">Synthesize realistic vocal tracks from text inputs.</p>
            </GlassCard>

            <GlassCard className="col-span-1 relative group">
              <Music className="size-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Melody-to-Song</h3>
              <p className="text-sm text-muted-foreground">Hum a tune and let our AI orchestrate a full arrangement.</p>
            </GlassCard>

            <GlassCard className="col-span-1 lg:col-span-2 flex items-center justify-between group">
              <div>
                <h3 className="text-lg font-bold text-white">Style Transfer</h3>
                <p className="text-sm text-muted-foreground">Apply the timbre of one song to another.</p>
              </div>
              <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Sparkles className="size-6" />
              </div>
            </GlassCard>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
