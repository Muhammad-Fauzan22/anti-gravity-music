import { cn } from "@/lib/utils";
import Link from "next/link";
import { Sparkles, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-background/50 backdrop-blur-md transition-all duration-300">
            <div className="flex h-16 items-center justify-between px-6 lg:px-12 max-w-7xl mx-auto">
                <div className="flex items-center gap-3 text-white">
                    <div className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary border border-primary/30 shadow-[0_0_10px_rgba(182,19,236,0.3)]">
                        <Sparkles className="size-5" />
                    </div>
                    <Link href="/" className="text-white text-lg font-bold tracking-tight font-display hover:text-primary transition-colors">
                        Sonic AI
                    </Link>
                </div>

                <div className="hidden md:flex flex-1 justify-center gap-8">
                    <Link href="/studio" className="text-white/70 hover:text-primary hover:text-glow text-sm font-medium transition-all">
                        Studio
                    </Link>
                    <Link href="/explore" className="text-white/70 hover:text-primary hover:text-glow text-sm font-medium transition-all">
                        Community
                    </Link>
                    <Link href="#" className="text-white/70 hover:text-primary hover:text-glow text-sm font-medium transition-all">
                        Pricing
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <button className="text-white/70 hover:text-white md:hidden">
                        <Menu className="size-6" />
                    </button>

                    <button className="hidden md:flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-9 px-5 bg-white text-background hover:bg-white/90 transition-all hover:scale-105 active:scale-95 text-sm font-bold shadow-lg shadow-white/5">
                        <span>Start Creating</span>
                    </button>

                    <div className="size-8 rounded-full bg-gradient-to-tr from-primary to-secondary p-[1px]">
                        <div className="size-full rounded-full bg-background flex items-center justify-center">
                            <span className="text-xs font-bold text-white">U</span>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
