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
import { type AgendaItem } from '@/lib/schema';

interface MiniAgendaCalendarProps {
    agendas: AgendaItem[];
    programName: string;
}

export default function MiniAgendaCalendar({ agendas = [], programName }: MiniAgendaCalendarProps) {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)); // Default for the dummy data (March 2026)
    const [selectedAgendas, setSelectedAgendas] = useState<AgendaItem[] | null>(null);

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
        <div className="w-full">
            {/* Calendar Header with Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 text-slate-800 font-bold">
                    <CalendarIcon className="w-5 h-5 text-clay-accent" />
                    <span>Jadwal Kegiatan</span>
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={prevMonth} className="p-1.5 text-slate-400 hover:text-clay-accent hover:bg-slate-50 rounded-lg transition-colors">
                        <ChevronLeft size={18} />
                    </button>

                    <div className="flex items-center gap-1">
                        <Select value={currentMonth.toString()} onValueChange={setMonth}>
                            <SelectTrigger className="w-[110px] h-8 text-xs font-bold bg-slate-50 border-none shadow-none text-slate-700">
                                <SelectValue placeholder="Bulan" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-none shadow-clay-white p-1">
                                {months.map((m, i) => (
                                    <SelectItem key={i} value={i.toString()} className="rounded-lg text-xs cursor-pointer">
                                        {m}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={currentYear.toString()} onValueChange={setYear}>
                            <SelectTrigger className="w-[80px] h-8 text-xs font-bold bg-slate-50 border-none shadow-none text-slate-700">
                                <SelectValue placeholder="Tahun" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-none shadow-clay-white p-1 max-h-[200px]">
                                {years.map((y) => (
                                    <SelectItem key={y} value={y.toString()} className="rounded-lg text-xs cursor-pointer">
                                        {y}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <button onClick={nextMonth} className="p-1.5 text-slate-400 hover:text-clay-accent hover:bg-slate-50 rounded-lg transition-colors">
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white border border-slate-100 p-4 rounded-3xl shadow-sm">
                <div className="grid grid-cols-7 gap-1 mb-2">
                    {daysOfWeek.map(d => (
                        <div key={d} className="text-center font-bold text-slate-400 text-[10px] md:text-xs py-1">
                            {d}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map((cell, idx) => {
                        const hasAgenda = cell.agendas.length > 0;
                        const isToday = cell.day !== null &&
                            new Date().getDate() === cell.day &&
                            new Date().getMonth() === currentMonth &&
                            new Date().getFullYear() === currentYear;

                        if (cell.day === null) {
                            return <div key={`empty-${idx}`} className="bg-slate-50/50 rounded-xl min-h-[40px] md:min-h-[50px]" />;
                        }

                        return (
                            <button
                                key={`day-${cell.day}`}
                                className={`relative flex flex-col items-center justify-center p-1 min-h-[40px] md:min-h-[50px] border transition-all duration-300 overflow-hidden group rounded-xl
                  ${hasAgenda
                                        ? 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:scale-105 shadow-sm'
                                        : isToday
                                            ? 'bg-clay-bg border-clay-accent-light/50 text-clay-accent shadow-inner'
                                            : 'bg-white border-transparent text-slate-600 hover:bg-slate-50'
                                    }
                `}
                                onClick={() => hasAgenda && setSelectedAgendas(cell.agendas)}
                                disabled={!hasAgenda}
                            >
                                <span className="text-sm font-bold z-10">{cell.day}</span>
                                {hasAgenda && (
                                    <div className="absolute bottom-1 w-1 h-1 rounded-full bg-current opacity-70" />
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 font-medium px-2 pb-2">
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-50 border border-blue-200"></div> Ada Kegiatan</div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-clay-bg border border-clay-accent-light/50"></div> Hari Ini</div>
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
                                {programName} ({selectedAgendas?.length || 0} Kegiatan)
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
