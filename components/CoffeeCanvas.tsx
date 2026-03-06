'use client';

import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 174;

export default function CoffeeCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(0);

    useEffect(() => {
        // Preload images
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const frameNumber = i.toString().padStart(3, '0');
            img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
            img.onload = () => {
                loadedCount++;
                setLoaded(loadedCount);
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    useEffect(() => {
        if (images.length === 0 || loaded < FRAME_COUNT) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        // Set canvas dimensions explicitly to match viewport
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();

        // Draw frame
        const render = (index: number) => {
            if (!images[index] || !context || !canvas) return;

            context.clearRect(0, 0, canvas.width, canvas.height);

            const img = images[index];
            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;

            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;

            if (canvasRatio > imgRatio) {
                drawWidth = canvas.width;
                drawHeight = canvas.width / imgRatio;
                offsetY = (canvas.height - drawHeight) / 2;
            } else {
                drawHeight = canvas.height;
                drawWidth = canvas.height * imgRatio;
                offsetX = (canvas.width - drawWidth) / 2;
            }

            context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        };

        const getScrollFraction = () => {
            if (!container) return 0;
            const { top, height } = container.getBoundingClientRect();
            // The container is 400vh tall. We want the animation to complete
            // exactly when the user scrolls to the bottom of this container.
            const scrollTotal = height - window.innerHeight;
            let fraction = -top / scrollTotal;
            return Math.max(0, Math.min(1, fraction));
        };

        let animationFrameId: number;
        let currentFrame = -1;

        const handleScroll = () => {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);

            animationFrameId = requestAnimationFrame(() => {
                const fraction = getScrollFraction();
                const frameIndex = Math.min(
                    FRAME_COUNT - 1,
                    Math.floor(fraction * FRAME_COUNT)
                );

                // Only re-render if frame changed
                if (frameIndex !== currentFrame) {
                    render(frameIndex);
                    currentFrame = frameIndex;
                }
            });
        };

        const handleResize = () => {
            resizeCanvas();
            currentFrame = -1; // force re-render
            handleScroll();
        };

        // Initial setup
        render(0);
        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        };
    }, [images, loaded]);

    return (
        <div ref={containerRef} style={{ height: '400vh', width: '100%', position: 'relative' }}>
            <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {loaded < FRAME_COUNT && (
                    <div style={{ position: 'absolute', zIndex: 50, color: 'white', fontFamily: 'monospace', fontSize: '0.875rem', letterSpacing: '0.1em', opacity: 0.5 }}>
                        LOADING EXPERIENCE {Math.floor((loaded / FRAME_COUNT) * 100)}%
                    </div>
                )}
                <canvas
                    ref={canvasRef}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>
        </div>
    );
}
