"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const LINK_DISTANCE = 130;
const POINTER_DISTANCE = 180;

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
}

/** Slow constellation of dots that link to each other and to the pointer. */
const ParticleField = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        let width = 0;
        let height = 0;
        let frame = 0;
        let last = 0;
        let particles: Particle[] = [];
        const pointer = { x: -1000, y: -1000 };

        const line = (a: { x: number; y: number }, b: { x: number; y: number }, max: number, strength: number) => {
            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            if (distance >= max) return;
            ctx.strokeStyle = `rgba(167,139,250,${(1 - distance / max) * strength})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach((p, i) => {
                ctx.fillStyle = "rgba(196,181,253,0.45)";
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
                for (let j = i + 1; j < particles.length; j++) line(p, particles[j], LINK_DISTANCE, 0.14);
                line(p, pointer, POINTER_DISTANCE, 0.3);
            });
        };

        const resize = () => {
            // Mobile browsers fire resize when the address bar hides; keep the dots then.
            const widthChanged = window.innerWidth !== width;
            width = window.innerWidth;
            height = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (widthChanged) {
                const count = Math.min(70, Math.round((width * height) / 18000));
                particles = Array.from({ length: count }, () => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 14,
                    vy: (Math.random() - 0.5) * 14,
                    radius: 0.6 + Math.random() * 1.2,
                }));
            }
            draw();
        };

        const tick = (now: number) => {
            // Cap the step so dots don't jump after the tab was in the background.
            const seconds = Math.min((now - last) / 1000, 0.05);
            last = now;
            for (const p of particles) {
                p.x = (p.x + p.vx * seconds + width) % width;
                p.y = (p.y + p.vy * seconds + height) % height;
            }
            draw();
            frame = requestAnimationFrame(tick);
        };

        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        };

        resize();
        window.addEventListener("resize", resize);
        if (!reduceMotion) {
            window.addEventListener("pointermove", onMove);
            frame = requestAnimationFrame(tick);
        }
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", onMove);
        };
    }, [reduceMotion]);

    return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
};

export default ParticleField;
