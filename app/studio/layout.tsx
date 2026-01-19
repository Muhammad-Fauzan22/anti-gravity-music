import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "lucide-react";

export default function StudioLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="h-screen flex flex-col overflow-hidden bg-background">
            {/* Studio has a simplified navbar or uses the main one but maybe condensed */}
            <header className="h-14 border-b border-white/5 flex items-center justify-between px-4 bg-background z-20">
                <div className="flex items-center gap-2 font-bold text-white">
                    <div className="size-6 bg-primary/20 rounded flex items-center justify-center text-primary border border-primary/20">S</div>
                    <span>Sonic Studio</span>
                </div>
                <div className="flex items-center gap-4">
                    {/* Controls placeholder */}
                    <div className="text-xs text-muted-foreground">Project: Untitled 1</div>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                {children}
            </div>
        </div>
    );
}
