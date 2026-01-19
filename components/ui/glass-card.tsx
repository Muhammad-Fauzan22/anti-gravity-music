import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

export function GlassCard({ className, hoverEffect = true, children, ...props }: GlassCardProps) {
    return (
        <div
            className={cn(
                "glass-panel rounded-2xl p-6 transition-all duration-500",
                hoverEffect && "hover:border-primary/50 hover:shadow-[0_0_20px_rgba(182,19,236,0.2)] hover:-translate-y-2",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
