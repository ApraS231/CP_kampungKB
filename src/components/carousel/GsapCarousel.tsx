'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselProps {
    images: string[];
    autoplay?: boolean;
    interval?: number;
}

export default function GsapCarousel({ images, autoplay = true, interval = 5000 }: CarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const [dragStart, setDragStart] = useState<number | null>(null);

    const totalSlides = images.length;

    const goToSlide = useCallback((index: number) => {
        if (totalSlides <= 1) return;

        let targetIndex = index;
        if (targetIndex < 0) targetIndex = totalSlides - 1;
        if (targetIndex >= totalSlides) targetIndex = 0;

        setCurrentIndex(targetIndex);
    }, [totalSlides]);

    const nextSlide = useCallback(() => goToSlide(currentIndex + 1), [currentIndex, goToSlide]);
    const prevSlide = useCallback(() => goToSlide(currentIndex - 1), [currentIndex, goToSlide]);

    const resetTimer = useCallback(() => {
        if (timerRef.current) clearInterval(timerRef.current);
        if (autoplay && totalSlides > 1) {
            timerRef.current = setInterval(nextSlide, interval);
        }
    }, [autoplay, interval, nextSlide, totalSlides]);

    useEffect(() => {
        if (totalSlides === 0) return;

        const isMobile = window.innerWidth < 768; // Adjust distances on mobile
        const baseOffset = isMobile ? 35 : 45; // X% offset per stack level

        slidesRef.current.forEach((slide, i) => {
            if (!slide) return;

            // Calculate distance from current index with wrap around
            let diff = i - currentIndex;

            // Normalize diff to closest path if sweeping past half the stack
            if (diff > Math.floor(totalSlides / 2)) diff -= totalSlides;
            if (diff < -Math.floor(totalSlides / 2)) diff += totalSlides;

            // Special handling if there are exactly 2 slides to avoid them splitting incorrectly
            if (totalSlides === 2 && i !== currentIndex) diff = 1;

            const absDiff = Math.abs(diff);

            // The active card is diff === 0
            // Cards scale down and fade out the further they are from the active card
            const isActive = diff === 0;
            const xPercent = diff * baseOffset; // Spread cards horizontally
            const scale = 1 - absDiff * 0.12; // Shrink by 12% per layer
            const opacity = 1 - absDiff * 0.35; // Fade out per layer
            const zIndex = totalSlides - absDiff; // Active is top, others go underneath

            // 3D rotation effect. Rotate opposite to diff direction.
            const rotateY = -diff * 15;

            // Active cards get an automatic drop shadow, background cards slightly dark
            const brightness = 1 - absDiff * 0.15;

            gsap.to(slide, {
                xPercent: xPercent,
                scale: scale,
                opacity: opacity,
                zIndex: zIndex,
                rotationY: rotateY,
                filter: `brightness(${brightness})`,
                duration: 0.8,
                ease: "power3.out",
                overwrite: "auto",
                // Transform origin to back for perspective
                transformOrigin: "50% 50% -100px"
            });
        });

        resetTimer();

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [currentIndex, totalSlides, resetTimer]);

    // Touch/Mouse swipe handlers
    const handleDragStart = (e: React.TouchEvent | React.MouseEvent) => {
        if (timerRef.current) clearInterval(timerRef.current);
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        setDragStart(clientX);
    };

    const handleDragEnd = (e: React.TouchEvent | React.MouseEvent) => {
        if (dragStart === null) return;

        const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : (e as React.MouseEvent).clientX;
        const diffX = dragStart - clientX;

        // Threshold to trigger a swipe
        if (Math.abs(diffX) > 50) {
            if (diffX > 0) nextSlide();
            else prevSlide();
        } else {
            resetTimer(); // Resume timer if dragged slightly but not swiped
        }

        setDragStart(null);
    };

    if (!images || images.length === 0) return null;

    return (
        <div
            className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-[2rem] p-4 group"
            ref={containerRef}
            style={{ perspective: "1200px" }} // Perspective for 3D effect
        >
            <div
                className="relative w-full aspect-video flex items-center justify-center transform-style-3d cursor-grab active:cursor-grabbing"
                onMouseDown={handleDragStart}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={handleDragStart}
                onTouchEnd={handleDragEnd}
            >
                {images.map((src, i) => (
                    <div
                        key={i}
                        ref={el => { if (el) slidesRef.current[i] = el; }}
                        className="absolute w-3/4 md:w-2/3 h-full rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)] will-change-transform"
                        onClick={() => {
                            // Clicking a side card makes it active
                            if (currentIndex !== i) goToSlide(i);
                        }}
                    >
                        <img
                            src={src}
                            alt={`Galeri ${i + 1}`}
                            loading="lazy"
                            className="w-full h-full object-cover pointer-events-none"
                        />
                    </div>
                ))}
            </div>

            {/* Navigation Controls */}
            {totalSlides > 1 && (
                <>
                    <button
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); prevSlide(); }}
                        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white text-blue-600 shadow-sm hover:bg-slate-50 hover:shadow hover:scale-110 active:scale-95 transition-all opacity-0 md:opacity-100 md:group-hover:opacity-100 z-50 pointer-events-auto"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white text-blue-600 shadow-sm hover:bg-slate-50 hover:shadow hover:scale-110 active:scale-95 transition-all opacity-0 md:opacity-100 md:group-hover:opacity-100 z-50 pointer-events-auto"
                        aria-label="Next slide"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Indicators */}
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-3 z-50 pointer-events-auto">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                onClick={(e) => { e.preventDefault(); e.stopPropagation(); goToSlide(i); }}
                                className={`transition-all duration-300 rounded-full ${currentIndex === i
                                    ? 'w-8 h-3 bg-clay-accent shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                                    : 'w-3 h-3 bg-white hover:bg-slate-100 drop-shadow-md border border-slate-200/50'
                                    }`}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
