'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { type Program, type BentoItem } from '@/lib/schema';
import { useEffect, useState } from 'react';
import FileUploader from '@/components/admin/FileUploader';

interface ProgramFormProps {
    programKey: string;
    config: Program;
    onChange: (data: Program) => void;
}

export default function ProgramForm({ programKey, config, onChange }: ProgramFormProps) {
    // If config is undefined (e.g., initial state is empty or error), provide a default structure
    const [localData, setLocalData] = useState<Program>(config || { title: '', bento_intro: [], carousel_images: [] });

    // Removed useEffect to prevent infinite loop

    const handleTitleChange = (val: string) => {
        const newData = { ...localData, title: val };
        setLocalData(newData);
        onChange(newData);
    };

    // Bento Items Handlers
    const handleAddBento = () => {
        const newData = {
            ...localData,
            bento_intro: [...(localData.bento_intro || []), { type: 'text' as const, content: 'Teks baru' }]
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleRemoveBento = (index: number) => {
        const newData = {
            ...localData,
            bento_intro: (localData.bento_intro || []).filter((_, i) => i !== index)
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleBentoChange = (index: number, field: keyof BentoItem, value: string) => {
        const newBento = [...(localData.bento_intro || [])];
        (newBento[index] as any)[field] = value;
        const newData = { ...localData, bento_intro: newBento };
        setLocalData(newData);
        onChange(newData);
    };

    // Carousel Handlers
    const handleAddImage = () => {
        const newData = {
            ...localData,
            carousel_images: [...(localData.carousel_images || []), '']
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleRemoveImage = (index: number) => {
        const newData = {
            ...localData,
            carousel_images: (localData.carousel_images || []).filter((_, i) => i !== index)
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleImageUpdate = (index: number, url: string) => {
        const newImages = [...(localData.carousel_images || [])];
        newImages[index] = url;
        const newData = { ...localData, carousel_images: newImages };
        setLocalData(newData);
        onChange(newData);
    };

    // Sub Program Handlers
    const handleAddSubProgram = () => {
        const newData = {
            ...localData,
            sub_programs: [...(localData.sub_programs || []), { title: '', description: '', module_url: '' }]
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleRemoveSubProgram = (index: number) => {
        const newData = {
            ...localData,
            sub_programs: (localData.sub_programs || []).filter((_, i) => i !== index)
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleSubProgramChange = (index: number, field: keyof NonNullable<Program['sub_programs']>[0], value: string) => {
        const newSubPrograms = [...(localData.sub_programs || [])];
        (newSubPrograms[index] as any)[field] = value;
        const newData = { ...localData, sub_programs: newSubPrograms };
        setLocalData(newData);
        onChange(newData);
    };

    // Agenda Handlers
    const handleAddAgenda = () => {
        const newData = {
            ...localData,
            agendas: [...(localData.agendas || []), { title: '', date: '', time: '', description: '' }]
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleRemoveAgenda = (index: number) => {
        const newData = {
            ...localData,
            agendas: (localData.agendas || []).filter((_, i) => i !== index)
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleAgendaChange = (index: number, field: keyof NonNullable<Program['agendas']>[0], value: string) => {
        const newAgendas = [...(localData.agendas || [])];
        (newAgendas[index] as any)[field] = value;
        const newData = { ...localData, agendas: newAgendas };
        setLocalData(newData);
        onChange(newData);
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-300">

            {/* 1. Header & Title & Icon */}
            <div className="bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-6">
                    <h3 className="text-xl font-bold text-slate-800 uppercase tracking-wider">{programKey} - Pengaturan Dasar</h3>
                    <div className="space-y-3">
                        <Label htmlFor={`title-${programKey}`} className="text-sm font-bold text-slate-700">Nama Kepanjangan Program</Label>
                        <Input
                            id={`title-${programKey}`}
                            value={localData.title}
                            onChange={e => handleTitleChange(e.target.value)}
                            className="clay-input h-12 text-lg font-medium shadow-none border-slate-200"
                            placeholder="Misal: Bina Keluarga Balita"
                        />
                    </div>
                </div>

                {/* Icon Uploader */}
                <div className="w-full md:w-48 shrink-0 flex flex-col justify-center">
                    <Label className="text-sm font-bold text-slate-700 mb-3 text-center md:text-left">Ikon / Logo Program</Label>
                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 relative group flex items-center justify-center">
                        <FileUploader
                            currentImageUrl={localData.icon_url}
                            onUploadComplete={(url) => {
                                const newData = { ...localData, icon_url: url };
                                setLocalData(newData);
                                onChange(newData);
                            }}
                            className="w-full text-center"
                        />
                        {localData.icon_url && (
                            <button
                                onClick={() => {
                                    const newData = { ...localData, icon_url: '' };
                                    setLocalData(newData);
                                    onChange(newData);
                                }}
                                className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-slate-200 text-red-500 rounded-full flex items-center justify-center shadow-md hover:bg-red-50 hover:text-red-600 transition-colors md:opacity-0 md:group-hover:opacity-100 opacity-100"
                            >
                                <Trash2 size={14} />
                            </button>
                        )}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2 text-center md:text-left">Gambar untuk ikon di Beranda</p>
                </div>
            </div>

            {/* 2. Bento Grid Items */}
            <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-3xl shadow-sm">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">Bento Grid (Pengenalan Program)</h3>
                        <p className="text-sm text-slate-500">Susunan kotak-kotak ringkasan, teks, atau gambar di atas.</p>
                    </div>
                    <Button onClick={handleAddBento} className="clay-btn-white shadow-sm font-bold border border-slate-200">
                        <Plus size={16} className="mr-2" /> Tambah Blok
                    </Button>
                </div>

                <div className="space-y-4">
                    {(localData.bento_intro || []).map((bento, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 group relative">

                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Tipe Konten</Label>
                                    <Select value={bento.type} onValueChange={(val: any) => handleBentoChange(index, 'type', val)}>
                                        <SelectTrigger className="bg-white shadow-none border-slate-200">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="text">Teks Paragraf</SelectItem>
                                            <SelectItem value="image">Gambar / Foto</SelectItem>
                                            <SelectItem value="stats">Angka Statistik</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Ukuran Kotak</Label>
                                    <Select value={bento.layout || 'auto'} onValueChange={(val: any) => handleBentoChange(index, 'layout', val === 'auto' ? undefined : val)}>
                                        <SelectTrigger className="bg-white shadow-none border-slate-200">
                                            <SelectValue placeholder="Otomatis" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="auto">Otomatis</SelectItem>
                                            <SelectItem value="small">Kecil (1 Kolom)</SelectItem>
                                            <SelectItem value="medium">Sedang (2 Kolom)</SelectItem>
                                            <SelectItem value="large">Besar (2x2 Kolom)</SelectItem>
                                            <SelectItem value="wide">Lebar (Penuh)</SelectItem>
                                            <SelectItem value="tall">Tinggi (1x2 Kolom)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="flex-1 space-y-3 border-l md:border-t-0 border-t border-slate-200 md:pl-4 pt-4 md:pt-0">
                                {bento.type === 'text' && (
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Konten Teks</Label>
                                        <Textarea
                                            value={bento.content || ''}
                                            onChange={e => handleBentoChange(index, 'content', e.target.value)}
                                            className="bg-white border-slate-200 shadow-none min-h-[100px]"
                                        />
                                    </div>
                                )}

                                {bento.type === 'image' && (
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Unggah Gambar Bento</Label>
                                        <FileUploader
                                            currentImageUrl={bento.url}
                                            onUploadComplete={(url) => handleBentoChange(index, 'url', url)}
                                        />
                                    </div>
                                )}

                                {bento.type === 'stats' && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Angka Target</Label>
                                            <Input
                                                value={bento.value || ''}
                                                onChange={e => handleBentoChange(index, 'value', e.target.value)}
                                                placeholder="Misal: 450"
                                                className="bg-white border-slate-200 font-bold"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Keterangan / Label</Label>
                                            <Input
                                                value={bento.label || ''}
                                                onChange={e => handleBentoChange(index, 'label', e.target.value)}
                                                placeholder="Misal: Keluarga Terdata"
                                                className="bg-white border-slate-200"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-row md:flex-col justify-end gap-2 md:pl-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-full" onClick={() => handleRemoveBento(index)}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>

                        </div>
                    ))}

                    {(!localData.bento_intro || localData.bento_intro.length === 0) && (
                        <div className="text-center py-8">
                            <p className="text-slate-500">Tidak ada blok konten bento.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* 3. Program Carousel */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">Galeri Foto (Kegiatan Program)</h3>
                        <p className="text-sm text-slate-500">Foto dokumentasi yang akan tayang dalam bentuk slider di bawah.</p>
                    </div>
                    <Button onClick={handleAddImage} variant="outline" size="sm" className="rounded-lg shadow-sm font-bold flex gap-2">
                        <Plus size={16} /> Tambah Foto
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(localData.carousel_images || []).map((imgUrl, index) => (
                        <div key={index} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative group">
                            <FileUploader
                                currentImageUrl={imgUrl}
                                onUploadComplete={(url) => handleImageUpdate(index, url)}
                                className="mb-3"
                            />
                            <button
                                onClick={() => handleRemoveImage(index)}
                                className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-slate-200 text-red-500 rounded-full flex items-center justify-center shadow-md hover:bg-red-50 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 md:opacity-100"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}
                    {(!localData.carousel_images || localData.carousel_images.length === 0) && (
                        <div className="col-span-full text-center py-6">
                            <p className="text-slate-500">Tidak ada foto carousel.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* 4. Sub Programs */}
            <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-3xl shadow-sm">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">Sub-Program / Menu</h3>
                        <p className="text-sm text-slate-500">Daftar layanan atau sub-bagian di dalam program ini.</p>
                    </div>
                    <Button onClick={handleAddSubProgram} className="clay-btn-white shadow-sm font-bold border border-slate-200">
                        <Plus size={16} className="mr-2" /> Tambah Sub-Program
                    </Button>
                </div>

                <div className="space-y-4">
                    {(localData.sub_programs || []).map((sub, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 group relative">
                            <div className="flex-1 space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Judul Sub-Program</Label>
                                        <Input
                                            value={sub.title}
                                            onChange={e => handleSubProgramChange(index, 'title', e.target.value)}
                                            className="bg-white border-slate-200"
                                            placeholder="Judul layanan..."
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Link / URL Modul (Opsional)</Label>
                                        <Input
                                            value={sub.module_url || ''}
                                            onChange={e => handleSubProgramChange(index, 'module_url', e.target.value)}
                                            className="bg-white border-slate-200"
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Deskripsi Singkat</Label>
                                        <Textarea
                                            value={sub.description}
                                            onChange={e => handleSubProgramChange(index, 'description', e.target.value)}
                                            className="bg-white border-slate-200 min-h-[120px]"
                                            placeholder="Jelaskan secara ringkas tentang sub-program ini..."
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Banner Sub-Program (Opsional)</Label>
                                        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 relative group flex items-center justify-center">
                                            <FileUploader
                                                currentImageUrl={sub.image_url}
                                                onUploadComplete={(url) => handleSubProgramChange(index, 'image_url', url)}
                                                className="w-full text-center"
                                            />
                                            {sub.image_url && (
                                                <button
                                                    onClick={() => handleSubProgramChange(index, 'image_url', '')}
                                                    className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-slate-200 text-red-500 rounded-full flex items-center justify-center shadow-md hover:bg-red-50 hover:text-red-600 transition-colors md:opacity-0 md:group-hover:opacity-100 opacity-100"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-row md:flex-col justify-end gap-2 md:pl-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-full" onClick={() => handleRemoveSubProgram(index)}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        </div>
                    ))}

                    {(!localData.sub_programs || localData.sub_programs.length === 0) && (
                        <div className="text-center py-8">
                            <p className="text-slate-500">Belum ada Sub-Program.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* 5. Mini Agenda */}
            <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-3xl shadow-sm">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">Mini Agenda Program</h3>
                        <p className="text-sm text-slate-500">Jadwal kegiatan spesifik yang hanya muncul di halaman program ini.</p>
                    </div>
                    <Button onClick={handleAddAgenda} className="clay-btn-white shadow-sm font-bold border border-slate-200">
                        <Plus size={16} className="mr-2" /> Tambah Agenda
                    </Button>
                </div>

                <div className="space-y-4">
                    {(localData.agendas || []).map((agenda, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 group relative">
                            <div className="flex-1 space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Tanggal</Label>
                                        <Input
                                            type="date"
                                            value={agenda.date}
                                            onChange={e => handleAgendaChange(index, 'date', e.target.value)}
                                            className="bg-white border-slate-200"
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Waktu</Label>
                                        <Input
                                            type="time"
                                            value={agenda.time}
                                            onChange={e => handleAgendaChange(index, 'time', e.target.value)}
                                            className="bg-white border-slate-200"
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Judul Kegiatan</Label>
                                        <Input
                                            value={agenda.title}
                                            onChange={e => handleAgendaChange(index, 'title', e.target.value)}
                                            className="bg-white border-slate-200"
                                            placeholder="Contoh: Rapat Evaluasi..."
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Deskripsi Kegiatan</Label>
                                    <Textarea
                                        value={agenda.description || ''}
                                        onChange={e => handleAgendaChange(index, 'description', e.target.value)}
                                        className="bg-white border-slate-200 min-h-[60px]"
                                        placeholder="Keterangan singkat..."
                                    />
                                </div>
                            </div>

                            <div className="flex flex-row md:flex-col justify-end gap-2 md:pl-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-full" onClick={() => handleRemoveAgenda(index)}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        </div>
                    ))}

                    {(!localData.agendas || localData.agendas.length === 0) && (
                        <div className="text-center py-8">
                            <p className="text-slate-500">Belum ada agenda program.</p>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
}
