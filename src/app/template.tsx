'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Template({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate page in
            gsap.fromTo(
                containerRef.current,
                { opacity: 0, y: 15 },
                { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
            );
        }, containerRef);

        // Smooth scroll to top on mount
        window.scrollTo({ top: 0, behavior: 'instant' });

        return () => ctx.revert(); // Cleanup GSAP animations on unmount
    }, []);

    return (
        <div ref={containerRef} className="w-full">
            {children}
        </div>
    );
}
