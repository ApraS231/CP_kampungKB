'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, CalendarDays, Baby, Bookmark } from 'lucide-react';

const BASE_NAV_ITEMS = [
    { id: 'beranda', label: 'Beranda', icon: Home, href: '/' },
    { id: 'agenda', label: 'Agenda', icon: CalendarDays, href: '/agenda' },
];

export default function LiquidNavbar() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [programs, setPrograms] = useState<any[]>([]);

    useEffect(() => {
        fetch('/api/config')
            .then(res => res.json())
            .then(data => {
                if (data && data.programs) {
                    const progList = Object.keys(data.programs).map(key => ({
                        id: key,
                        // Provide a short label or full title
                        label: key.replace(/_/g, ' ').toUpperCase(),
                        href: `/program/${key}`,
                        icon: Bookmark
                    }));
                    setPrograms(progList);
                }
            })
            .catch(err => console.error("Could not fetch programs for navbar", err));
    }, []);

    const ALL_NAV_ITEMS = [...BASE_NAV_ITEMS, ...programs];

    // Detect scroll for dynamic glass effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    if (pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <>
            {/* Desktop & Mobile Top Bar */}
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-2 sm:px-4 py-4 md:py-6 ${isScrolled ? 'md:py-4' : ''}`}
            >
                <div
                    className={`w-[98vw] max-w-[1600px] mx-auto flex items-center justify-between rounded-full px-4 py-3 md:px-6 md:py-4 transition-all duration-500 gap-4
                    ${isScrolled
                            ? 'bg-white/95 backdrop-blur-md border border-slate-200 shadow-sm'
                            : 'bg-white/80 backdrop-blur-md border border-transparent'
                        }`}
                >
                    {/* Entire Row (Scrollable wrapper for desktop) */}
                    <div className="flex items-center gap-4 lg:gap-6 flex-1 overflow-x-auto custom-scrollbar pb-1 md:pb-0 hide-scrollbar-on-desktop">
                        {/* Logo/Brand */}
                        <Link href="/" className="flex items-center gap-3 group shrink-0">
                            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors shrink-0">
                                <Baby className="text-white w-6 h-6" />
                            </div>
                            <div className="flex flex-col hidden lg:flex shrink-0">
                                <span className="font-bold text-slate-800 text-lg leading-tight group-hover:text-blue-600 transition-colors truncate">Kampung KB</span>
                                <span className="text-xs font-medium text-slate-500 truncate mt-0.5">Bestari Belimbing</span>
                            </div>
                        </Link>

                        {/* Divider */}
                        <div className="hidden md:block w-px h-8 bg-slate-300/60 rounded-full shrink-0"></div>

                        {/* All Links Inline */}
                        <nav className="hidden md:flex items-center gap-1.5 shrink-0">
                            {BASE_NAV_ITEMS.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.id}
                                        href={item.href}
                                        title={item.label}
                                        className={`px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 shrink-0
                                            ${isActive
                                                ? 'text-blue-600 bg-blue-50'
                                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                            }`}
                                    >
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}

                            {/* Programs Divider */}
                            {programs.length > 0 && (
                                <div className="w-[1.5px] h-5 bg-slate-200 mx-2 rounded-full shrink-0"></div>
                            )}

                            {programs.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.id}
                                        href={item.href}
                                        title={item.label}
                                        className={`px-3.5 py-1.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 shrink-0
                                            ${isActive
                                                ? 'text-white bg-blue-600 shadow-sm'
                                                : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600 border border-transparent'
                                            }`}
                                    >
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden z-50 p-2.5 rounded-xl bg-slate-50 border border-slate-200 shadow-sm text-slate-700 hover:text-blue-600 transition-colors shrink-0"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Mobile Navigation Full Screen Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-white transition-all duration-500 ease-in-out flex flex-col pt-32 px-6 md:hidden
                ${mobileMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'}`}
            >
                <div className="flex flex-col gap-3 overflow-y-auto pb-24 max-h-screen custom-scrollbar">
                    {/* Base Items */}
                    {BASE_NAV_ITEMS.map((item, i) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                className={`flex items-center gap-4 px-6 py-4 rounded-xl text-lg font-bold transition-all shrink-0
                                    ${isActive
                                        ? 'bg-blue-600 text-white shadow-md translate-x-1'
                                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                                    }`}
                                style={{
                                    transitionDelay: mobileMenuOpen ? `${Math.min(i, 10) * 50}ms` : '0ms',
                                    opacity: mobileMenuOpen ? 1 : 0,
                                    transform: `translateX(${mobileMenuOpen ? (isActive ? '8px' : '0') : '-20px'})`
                                }}
                            >
                                <span className="truncate">{item.label}</span>
                            </Link>
                        );
                    })}

                    {/* Program Section Header Mobile */}
                    <div className="mt-4 mb-2 flex items-center gap-3 px-2">
                        <div className="w-8 h-px bg-slate-300"></div>
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Semua Program</span>
                        <div className="flex-1 h-px bg-slate-300"></div>
                    </div>

                    {/* Program List Mobile */}
                    {programs.map((item, i) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                className={`flex items-center gap-4 px-6 py-3.5 rounded-xl text-base font-bold transition-all shrink-0
                                    ${isActive
                                        ? 'bg-blue-50 text-blue-600 border border-blue-100 translate-x-1'
                                        : 'bg-transparent text-slate-600 hover:bg-slate-50 border border-transparent'
                                    }`}
                            >
                                <div className={`w-2 h-2 rounded-full shrink-0 ${isActive ? 'bg-blue-600' : 'bg-slate-300'}`}></div>
                                <span className="truncate">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
