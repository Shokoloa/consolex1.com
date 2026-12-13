'use client';

import { useEffect, useRef } from 'react';

// Neige de Noël : active du 1er décembre au 6 janvier. Passer FORCE à true pour la tester hors saison.
const FORCE = false;

const inSeason = () => {
    const now = new Date();
    return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
};

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; opacity: number };

export default function Snowfall() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas || !(FORCE || inSeason())) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.style.display = 'block';
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let w = 0;
        let h = 0;
        let raf = 0;
        let last = performance.now();
        const flakes: Flake[] = [];

        const make = (anywhere: boolean): Flake => ({
            x: Math.random() * w,
            y: anywhere ? Math.random() * h : -10,
            r: 1 + Math.random() * 2.5,
            speed: 25 + Math.random() * 35,
            drift: 8 + Math.random() * 18,
            phase: Math.random() * Math.PI * 2,
            opacity: 0.4 + Math.random() * 0.5,
        });

        const resize = () => {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(120, Math.round(w / 12)); // moins de flocons sur mobile
            while (flakes.length < count) flakes.push(make(true));
            flakes.length = count;
        };

        const frame = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            // flocons clairs sur thème sombre, bleutés sur thème clair pour rester visibles
            ctx.fillStyle = document.documentElement.dataset.theme === 'light' ? '#7aa2d6' : '#ffffff';
            ctx.clearRect(0, 0, w, h);
            flakes.forEach((f, i) => {
                f.y += f.speed * (0.5 + f.r / 3) * dt; // les gros flocons tombent plus vite
                f.x += Math.sin(now / 1500 + f.phase) * f.drift * dt;
                if (f.y > h + 10) flakes[i] = make(false);
                else if (f.x < -10) f.x = w + 10;
                else if (f.x > w + 10) f.x = -10;
                ctx.globalAlpha = f.opacity;
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fill();
            });
            raf = requestAnimationFrame(frame);
        };

        resize();
        window.addEventListener('resize', resize);
        raf = requestAnimationFrame(frame);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-60 hidden size-full print:hidden" />;
}