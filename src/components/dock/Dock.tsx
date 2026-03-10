'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Home,
    CalendarDays,
    Baby,
    HeartHandshake,
    Users,
    Briefcase,
    Flame
} from 'lucide-react';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

const DOCK_ITEMS = [
    { id: 'beranda', label: 'Beranda', icon: Home, href: '/' },
    { id: 'agenda', label: 'Agenda', icon: CalendarDays, href: '/agenda' },
    { id: 'bkb', label: 'BKB', icon: Baby, href: '/program/bkb' },
    { id: 'bkr', label: 'BKR', icon: Users, href: '/program/bkr' },
    { id: 'bkl', label: 'BKL', icon: HeartHandshake, href: '/program/bkl' },
    { id: 'uppks', label: 'UPPKS', icon: Briefcase, href: '/program/uppks' },
    { id: 'pik_r', label: 'PIK-R', icon: Flame, href: '/program/pik_r' },
];

export default function Dock() {
    const dockRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);
    const pathname = usePathname();
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (isMobile || !dockRef.current) return;

        const dock = dockRef.current;

        const handleMouseMove = (e: MouseEvent) => {
            const mouseX = e.clientX;

            itemsRef.current.forEach((item, index) => {
                if (!item) return;

                const rect = item.getBoundingClientRect();
                const itemCenterX = rect.left + rect.width / 2;

                // Calculate distance from mouse to the center of the item
                const distance = Math.abs(mouseX - itemCenterX);

                // Magnification logic
                const maxDistance = 150; // Distance at which effect starts
                const minScale = 1;
                const maxScale = 1.5;

                let scale = minScale;
                let yOffset = 0;

                if (distance < maxDistance) {
                    // Calculate scale based on distance (closer = bigger)
                    // Uses ease-out curve for smoother scaling
                    const progress = 1 - distance / maxDistance;
                    const easeProgress = Math.sin(progress * Math.PI / 2);
                    scale = minScale + (maxScale - minScale) * easeProgress;
                    yOffset = -10 * easeProgress; // Move up slightly when magnified
                }

                gsap.to(item, {
                    scale: scale,
                    y: yOffset,
                    duration: 0.1,
                    ease: "power2.out",
                    transformOrigin: "bottom center"
                });
            });
        };

        const handleMouseLeave = () => {
            itemsRef.current.forEach((item) => {
                if (!item) return;
                gsap.to(item, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: "elastic.out(1, 0.5)"
                });
            });
        };

        dock.addEventListener('mousemove', handleMouseMove);
        dock.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            dock.removeEventListener('mousemove', handleMouseMove);
            dock.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [isMobile]);

    return (
        <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
            <TooltipProvider delay={100}>
                <div
                    ref={dockRef}
                    className="flex items-end gap-2 md:gap-4 p-3 rounded-[2rem] clay-card-white pointer-events-auto overflow-x-auto md:overflow-visible max-w-full scrollbar-hide"
                >
                    {DOCK_ITEMS.map((item, index) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Tooltip key={item.id}>
                                <TooltipTrigger>
                                    <Link
                                        href={item.href}
                                        ref={(el) => {
                                            if (el) itemsRef.current[index] = el;
                                        }}
                                        className={`relative flex flex-col items-center justify-center min-w-[3rem] w-12 h-12 md:min-w-[3.5rem] md:w-16 md:h-16 rounded-2xl transition-colors duration-200 shrink-0
                      ${isActive
                                                ? 'bg-clay-accent text-white shadow-inner border border-clay-accent-light/30'
                                                : 'bg-clay-bg text-slate-600 hover:text-clay-accent border border-white/50 shadow-sm hover:shadow-inner'
                                            }`}
                                    >
                                        <Icon className="w-5 h-5 md:w-8 md:h-8" />

                                        {isActive && (
                                            <div className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-clay-accent shadow-[0_0_5px_rgba(59,130,246,0.8)]" />
                                        )}
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent sideOffset={15} className="bg-slate-800 text-white border-none rounded-xl font-medium px-3 py-1.5 shadow-lg">
                                    <p>{item.label}</p>
                                </TooltipContent>
                            </Tooltip>
                        );
                    })}
                </div>
            </TooltipProvider>
        </div>
    );
}
