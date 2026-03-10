'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, CalendarClock } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { type AgendaItem } from '@/lib/schema';
import { useEffect, useState } from 'react';

interface AgendaFormProps {
    config: AgendaItem[];
    onChange: (data: AgendaItem[]) => void;
}

export default function AgendaForm({ config, onChange }: AgendaFormProps) {
    const [localData, setLocalData] = useState<AgendaItem[]>(config || []);

    // Removed useEffect to prevent infinite loop

    const handleAddAgenda = () => {
        const newItem: AgendaItem = {
            date: new Date().toISOString().split('T')[0],
            time: '08:00',
            title: 'Agenda Baru',
            description: '',
        };
        const newData = [newItem, ...localData];
        setLocalData(newData);
        onChange(newData);
    };

    const handleRemoveAgenda = (index: number) => {
        const newData = localData.filter((_, i) => i !== index);
        setLocalData(newData);
        onChange(newData);
    };

    const handleChange = (index: number, field: keyof AgendaItem, value: string) => {
        const newData = [...localData];
        newData[index] = { ...newData[index], [field]: value };
        setLocalData(newData);
        onChange(newData);
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 text-clay-accent rounded-xl flex items-center justify-center">
                        <CalendarClock size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">Daftar Agenda</h3>
                        <p className="text-sm text-slate-500">Kelola jadwal kegiatan tingkat desa/kampung KB.</p>
                    </div>
                </div>

                <Button
                    onClick={handleAddAgenda}
                    className="clay-btn-blue shadow-sm font-bold flex gap-2"
                >
                    <Plus size={18} /> Tambah Agenda
                </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {localData.map((item, index) => (
                    <div key={index} className="bg-slate-50 border border-slate-200 p-6 rounded-[1.5rem] space-y-4 relative group">
                        <button
                            onClick={() => handleRemoveAgenda(index)}
                            className="absolute top-4 right-4 w-8 h-8 bg-red-50 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors border border-red-100 opacity-0 group-hover:opacity-100 md:opacity-100"
                            title="Hapus Agenda"
                        >
                            <Trash2 size={16} />
                        </button>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs font-bold text-slate-500 uppercase">Tanggal</Label>
                                <Input
                                    type="date"
                                    value={item.date}
                                    onChange={e => handleChange(index, 'date', e.target.value)}
                                    className="bg-white shadow-none border-slate-200"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-bold text-slate-500 uppercase">Waktu</Label>
                                <Input
                                    type="time"
                                    value={item.time}
                                    onChange={e => handleChange(index, 'time', e.target.value)}
                                    className="bg-white shadow-none border-slate-200"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs font-bold text-slate-500 uppercase">Judul Kegiatan</Label>
                            <Input
                                value={item.title}
                                onChange={e => handleChange(index, 'title', e.target.value)}
                                className="bg-white shadow-none border-slate-200 font-bold text-slate-800"
                                placeholder="Contoh: Posyandu Balita RW 05"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs font-bold text-slate-500 uppercase">Deskripsi / Lokasi</Label>
                            <Textarea
                                value={item.description || ''}
                                onChange={e => handleChange(index, 'description', e.target.value)}
                                className="bg-white shadow-none border-slate-200 resize-none h-24"
                                placeholder="Rincian acara..."
                            />
                        </div>
                    </div>
                ))}
            </div>

            {localData.length === 0 && (
                <div className="py-16 text-center border-2 border-dashed border-slate-200 rounded-[2rem] bg-slate-50">
                    <CalendarClock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-600">Belum ada agenda</h3>
                    <p className="text-slate-500 mt-2 mb-6">Tambahkan jadwal kegiatan pertama Anda untuk ditampilkan di halaman publik.</p>
                    <Button onClick={handleAddAgenda} className="clay-btn-blue">Buat Agenda Baru</Button>
                </div>
            )}
        </div>
    );
}
