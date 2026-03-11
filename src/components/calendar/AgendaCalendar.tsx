'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { formatDate } from '@/lib/utils';

interface Agenda {
    date: string;
    title: string;
    time: string;
    description?: string;
}

interface AgendaCalendarProps {
    agendas?: Agenda[]; // Make opsional untuk amannya
}

export default function AgendaCalendar({ agendas = [] }: AgendaCalendarProps) {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)); // Default for the dummy data (March 2026)
    const [selectedAgendas, setSelectedAgendas] = useState<Agenda[] | null>(null);

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    // Navigation
    const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

    const setMonth = (m: string | null) => m && setCurrentDate(new Date(currentYear, parseInt(m), 1));
    const setYear = (y: string | null) => y && setCurrentDate(new Date(parseInt(y), currentMonth, 1));

    const months = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    // Generate years dynamically (e.g., from 2024 to 2030)
    const currentYearNum = new Date().getFullYear();
    const years = Array.from({ length: 7 }, (_, i) => currentYearNum - 2 + i);

    // Calendar Logic
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sunday, 1 = Monday

    // Adjust so Monday is first day of grid (0)
    const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    const daysOfWeek = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

    const calendarDays = useMemo(() => {
        const days = [];

        // Empty cells for previous month
        for (let i = 0; i < startOffset; i++) {
            days.push({ day: null, dateStr: '', agendas: [] });
        }

        // Days of current month
        for (let i = 1; i <= daysInMonth; i++) {
            // YYYY-MM-DD format with zero padding
            const mBase1 = currentMonth + 1;
            const mStr = mBase1 < 10 ? `0${mBase1}` : `${mBase1}`;
            const dStr = i < 10 ? `0${i}` : `${i}`;
            const fullDateStr = `${currentYear}-${mStr}-${dStr}`;

            const dayAgendas = agendas.filter(a => a.date === fullDateStr);

            days.push({
                day: i,
                dateStr: fullDateStr,
                agendas: dayAgendas
            });
        }

        return days;
    }, [currentMonth, currentYear, agendas, daysInMonth, startOffset]);

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Calendar Header with Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 py-4 px-6 clay-card-white rounded-3xl">
                <div className="flex items-center gap-3 text-clay-accent font-bold text-xl">
                    <CalendarIcon className="w-6 h-6" />
                    <span>Agenda Kegiatan</span>
                </div>

                <div className="flex items-center gap-4">
                    <button onClick={prevMonth} className="p-2 text-slate-500 hover:text-clay-accent bg-clay-bg rounded-lg hover:shadow-inner">
                        <ChevronLeft size={20} />
                    </button>

                    <div className="flex items-center gap-2">
                        <Select value={currentMonth.toString()} onValueChange={setMonth}>
                            <SelectTrigger className="w-[140px] clay-input shadow-none border border-slate-200 bg-white font-bold text-slate-700">
                                <SelectValue placeholder="Bulan">
                                    {months[currentMonth]}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-none shadow-clay-white bg-clay-surface p-2">
                                {months.map((m, i) => (
                                    <SelectItem key={i} value={i.toString()} className="rounded-xl focus:bg-clay-bg cursor-pointer py-2">
                                        {m}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={currentYear.toString()} onValueChange={setYear}>
                            <SelectTrigger className="w-[100px] clay-input shadow-none border border-slate-200 bg-white font-bold text-slate-700">
                                <SelectValue placeholder="Tahun">{currentYear}</SelectValue>
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-none shadow-clay-white bg-clay-surface p-2 max-h-[250px] overflow-y-auto">
                                {years.map((y) => (
                                    <SelectItem key={y} value={y.toString()} className="rounded-xl focus:bg-clay-bg cursor-pointer py-2">
                                        {y}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <button onClick={nextMonth} className="p-2 text-slate-500 hover:text-clay-accent bg-clay-bg rounded-lg hover:shadow-inner">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="clay-card-white p-6 rounded-[2rem]">
                <div className="grid grid-cols-7 gap-2 md:gap-4 mb-4">
                    {daysOfWeek.map(d => (
                        <div key={d} className="text-center font-bold text-slate-400 text-sm py-2">
                            {d}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 auto-rows-fr gap-2 md:gap-4">
                    {calendarDays.map((cell, idx) => {
                        const hasAgenda = cell.agendas.length > 0;
                        const isToday = cell.day !== null &&
                            new Date().getDate() === cell.day &&
                            new Date().getMonth() === currentMonth &&
                            new Date().getFullYear() === currentYear;

                        if (cell.day === null) {
                            return <div key={`empty-${idx}`} className="bg-slate-50/50 rounded-2xl min-h-[80px]" />;
                        }

                        return (
                            <button
                                key={`day-${cell.day}`}
                                className={`relative flex flex-col items-center justify-start py-2 px-1 min-h-[80px] md:min-h-[110px] border transition-all duration-300 overflow-hidden group
                  ${hasAgenda
                                        ? 'clay-card-blue hover:-translate-y-1 hover:shadow-lg'
                                        : isToday
                                            ? 'bg-clay-bg border-clay-accent-light/50 text-clay-accent shadow-inner rounded-2xl'
                                            : 'bg-white border-transparent text-slate-600 hover:bg-slate-50 rounded-2xl hover:shadow-sm'
                                    }
                `}
                                onClick={() => hasAgenda && setSelectedAgendas(cell.agendas)}
                                disabled={!hasAgenda}
                            >
                                <span className={`text-lg font-bold ${hasAgenda ? 'text-white drop-shadow-md' : ''}`}>{cell.day}</span>

                                {hasAgenda && (
                                    <div className="mt-2 w-full px-2 hidden md:block">
                                        <div className="text-[10px] bg-white/20 px-2 py-1.5 rounded-lg truncate w-full shadow-inner font-medium text-white group-hover:bg-white/30 transition-colors">
                                            {cell.agendas[0].title}
                                        </div>
                                        {cell.agendas.length > 1 && (
                                            <div className="text-[10px] font-bold text-blue-100 mt-1.5 bg-blue-900/20 rounded-full px-2 py-0.5 inline-block">
                                                +{cell.agendas.length - 1} Agenda Lainnya
                                            </div>
                                        )}
                                    </div>
                                )}

                                {hasAgenda && (
                                    <div className="absolute top-2 right-2 flex gap-0.5 md:hidden">
                                        {cell.agendas.slice(0, 3).map((_, i) => (
                                            <div key={i} className="w-1.5 h-1.5 rounded-full bg-white shadow-md animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                                        ))}
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Agenda Detail Dialog Modal */}
            <Dialog open={!!selectedAgendas} onOpenChange={(open) => !open && setSelectedAgendas(null)}>
                <DialogContent className="sm:max-w-md md:max-w-lg rounded-[2rem] p-0 overflow-hidden border-none shadow-clay-white bg-clay-surface gap-0 max-h-[85vh] flex flex-col">
                    <div className="bg-clay-accent p-6 text-white pb-8 z-20 shadow-md">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold flex flex-col gap-1">
                                <span className="text-blue-100 text-sm font-medium">
                                    {selectedAgendas && selectedAgendas.length > 0 ? formatDate(selectedAgendas[0].date) : ''}
                                </span>
                                Agenda ({selectedAgendas?.length || 0} Kegiatan)
                            </DialogTitle>
                        </DialogHeader>
                    </div>
                    <div className="p-6 -mt-4 bg-clay-surface rounded-t-[2rem] relative z-10 text-slate-600 shadow-[-4px_-8px_15px_rgba(0,0,0,0.05)] overflow-y-auto flex-1 custom-scrollbar">
                        <div className="flex flex-col gap-6 pt-2">
                            {selectedAgendas?.map((agenda, index) => (
                                <div key={index} className="flex flex-col gap-3 relative before:absolute before:inset-y-0 before:left-[-16px] before:w-1 before:bg-clay-accent/20 before:rounded-full">
                                    <div className="flex justify-between items-start gap-4">
                                        <h3 className="font-bold text-slate-800 text-lg leading-tight">{agenda.title}</h3>
                                        <div className="flex items-center gap-1.5 text-clay-accent font-bold text-xs bg-blue-50 px-2.5 py-1 rounded-full whitespace-nowrap">
                                            <CalendarIcon size={12} /> {agenda.time}
                                        </div>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed text-sm">{agenda.description}</p>

                                    {/* Divider if not last item */}
                                    {index < selectedAgendas.length - 1 && (
                                        <div className="w-full h-px bg-slate-100 mt-2"></div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="p-6 bg-clay-surface border-t border-slate-100 flex justify-end z-20">
                        <button
                            className="clay-btn-white"
                            onClick={() => setSelectedAgendas(null)}
                        >
                            Tutup
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
