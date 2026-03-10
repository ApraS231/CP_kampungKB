'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface BentoItem {
    type: 'text' | 'image' | 'stats';
    layout?: 'small' | 'medium' | 'large' | 'wide' | 'tall';
    content?: string;
    url?: string;
    label?: string;
    value?: string;
}

interface BentoGalleryProps {
    items: BentoItem[];
}

export default function BentoGallery({ items }: BentoGalleryProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        if (!containerRef.current || items.length === 0) return;

        let mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)"
        }, (context) => {
            const { isDesktop, isMobile } = context.conditions as { isDesktop: boolean; isMobile: boolean };

            // Loop through each bento item and apply specific animations
            itemsRef.current.forEach((el, index) => {
                if (!el) return;

                const type = el.dataset.type;

                // Base animation for all items (fade in and slide up)
                gsap.fromTo(el,
                    {
                        opacity: 0,
                        y: 50,
                        scale: isDesktop && type === 'image' ? 0.9 : 1
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: isMobile ? 0.6 : 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: isMobile ? "top 95%" : "top 85%",
                            end: isMobile ? undefined : "bottom 60%",
                            scrub: isMobile ? false : 0.5,
                            toggleActions: isMobile ? "play none none none" : "play reverse play reverse",
                        }
                    }
                );

                // Specific animation for stats (counter effect)
                if (type === 'stats') {
                    const valueElement = el.querySelector('.stat-value');
                    if (valueElement) {
                        const finalValue = parseFloat(valueElement.getAttribute('data-value') || '0');

                        gsap.fromTo(valueElement,
                            { innerHTML: 0 },
                            {
                                innerHTML: finalValue,
                                duration: isMobile ? 1.5 : 2,
                                ease: "power1.out",
                                snap: { innerHTML: 1 }, // Snap to whole numbers
                                scrollTrigger: {
                                    trigger: el,
                                    start: isMobile ? "top 95%" : "top 80%",
                                    toggleActions: isMobile ? "play none none none" : "play none none reverse",
                                }
                            }
                        );
                    }
                }
            });
        });

        return () => mm.revert(); // Cleanup GSAP matchMedia on unmount
    }, [items]);

    if (!items || items.length === 0) return null;

    // Function to determine CSS classes for masonry-like grid layout
    const getGridClasses = (item: BentoItem) => {
        if (item.layout) {
            switch (item.layout) {
                case 'small': return "md:col-span-1 aspect-square md:aspect-auto min-h-[150px]";
                case 'medium': return "md:col-span-2 aspect-auto min-h-[150px]";
                case 'large': return "md:col-span-2 md:row-span-2 aspect-[16/9] md:aspect-auto min-h-[300px]";
                case 'wide': return "md:col-span-3 lg:col-span-4 aspect-auto min-h-[150px]";
                case 'tall': return "md:col-span-1 md:row-span-2 min-h-[300px]";
            }
        }

        // Fallbacks
        if (item.type === 'image') return "md:col-span-2 md:row-span-2 aspect-[16/9] md:aspect-auto";
        if (item.type === 'text') return "md:col-span-2 aspect-auto min-h-[150px]";
        return "md:col-span-1 aspect-square md:aspect-auto min-h-[150px]"; // stats
    };

    return (
        <div
            ref={containerRef}
            className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(150px,auto)] w-full py-8"
        >
            {items.map((item, index) => (
                <div
                    key={index}
                    ref={el => {
                        if (el) itemsRef.current[index] = el;
                    }}
                    data-type={item.type}
                    className={`
            ${getGridClasses(item)}
            ${index % 2 === 0 ? 'clay-card-white' : 'clay-card-blue text-white'}
            p-6 md:p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group
          `}
                >
                    {item.type === 'text' && (
                        <p className={`text-lg md:text-xl font-medium leading-relaxed ${index % 2 === 0 ? 'text-slate-700' : 'text-blue-50'}`}>
                            {item.content}
                        </p>
                    )}

                    {item.type === 'image' && item.url && (
                        <>
                            <div className="absolute inset-0 bg-black/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <img
                                src={item.url}
                                alt="Bento Gallery Image"
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </>
                    )}

                    {item.type === 'stats' && (
                        <div className="flex flex-col items-center justify-center w-full h-full">
                            <div
                                className={`stat-value text-5xl md:text-6xl font-black mb-2 ${index % 2 === 0 ? 'text-clay-accent' : 'text-white drop-shadow-md'}`}
                                data-value={item.value?.replace(/[^0-9.]/g, '') || 0}
                            >
                                0
                            </div>
                            <div className={`text-sm md:text-base font-bold uppercase tracking-widest ${index % 2 === 0 ? 'text-slate-500' : 'text-blue-200'}`}>
                                {item.label}
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
