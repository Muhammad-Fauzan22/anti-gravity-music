import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-background border-t border-white/5 pt-16 pb-8 text-white relative z-10">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-white">
                        <div className="flex items-center justify-center size-6 rounded bg-primary/20 text-primary border border-primary/20">
                            <Sparkles className="size-3" />
                        </div>
                        <h2 className="text-base font-bold tracking-tight font-display">Sonic AI</h2>
                    </div>
                    <p className="text-white/40 text-sm">The future of audio generation.</p>
                </div>

                <div className="flex flex-col gap-4">
                    <h4 className="font-bold">Product</h4>
                    <Link href="/studio" className="text-white/60 hover:text-white text-sm transition-colors">Studio</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Mobile App</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">API</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Pricing</Link>
                </div>

                <div className="flex flex-col gap-4">
                    <h4 className="font-bold">Community</h4>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Discord</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Twitter</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Instagram</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Blog</Link>
                </div>

                <div className="flex flex-col gap-4">
                    <h4 className="font-bold">Legal</h4>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Privacy Policy</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Terms of Service</Link>
                    <Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Copyright</Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
                <p>© 2026 Sonic AI Inc. All rights reserved.</p>
                <div className="flex gap-4">
                    <span>English (US)</span>
                </div>
            </div>
        </footer>
    );
}
