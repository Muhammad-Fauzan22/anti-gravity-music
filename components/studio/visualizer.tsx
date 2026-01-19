'use client';

import { useEffect, useRef } from 'react';
import { audioEngine } from '@/lib/audio/engine';

export function Visualizer({ className }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        const particles: any[] = [];
        const particleCount = 100;

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 3 + 1,
                color: `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 50)}, ${Math.floor(Math.random() * 255)}, ${Math.random() * 0.5 + 0.2})`
            });
        }

        const render = () => {
            if (!canvas) return;

            // Resize handling
            if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
                canvas.width = canvas.clientWidth;
                canvas.height = canvas.clientHeight;
            }

            // Get waveform data (-1 to 1)
            const dataArray = audioEngine.getAnalysisData();

            // Calculate RMS (Root Mean Square) for overall volume/intensity
            let sum = 0;
            if (dataArray) {
                for (let i = 0; i < dataArray.length; i++) {
                    sum += dataArray[i] * dataArray[i];
                }
            }
            const rms = dataArray && dataArray.length > 0 ? Math.sqrt(sum / dataArray.length) : 0;

            // Sensitivity adjustment (Waveform is quiet usually)
            const intensity = Math.min(rms * 4, 1); // Boost signal

            // Clear with trail effect
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Update and draw particles
            particles.forEach(p => {
                // Anti-gravity movement: float up/randomly but react to bass
                p.x += p.vx * (1 + intensity * 2);
                p.y += p.vy - (intensity * 2); // Float up on beat

                // Wrap around
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * (1 + intensity), 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            });

            // connecting lines for "constellation" effect
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 + intensity * 0.1})`;
            ctx.lineWidth = 0.5;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className={`w-full h-full ${className}`} />;
}
