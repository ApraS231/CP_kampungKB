'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import FileUploader from '@/components/admin/FileUploader';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { BerandaSchema, type SiteConfig } from '@/lib/schema';
import { useEffect, useState } from 'react';

interface BerandaFormProps {
    config: SiteConfig['beranda'];
    onChange: (data: SiteConfig['beranda']) => void;
}

export default function BerandaForm({ config, onChange }: BerandaFormProps) {
    const [localData, setLocalData] = useState(config);

    // Removed useEffect to prevent infinite loop
    // Call onChange directly in handlers instead

    const handleChange = (field: keyof typeof localData, value: any) => {
        const newData = { ...localData, [field]: value };
        setLocalData(newData);
        onChange(newData);
    };

    const handleAddImage = () => {
        const newData = {
            ...localData,
            carousel_images: [...localData.carousel_images, '']
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleRemoveImage = (index: number) => {
        const newData = {
            ...localData,
            carousel_images: localData.carousel_images.filter((_, i) => i !== index)
        };
        setLocalData(newData);
        onChange(newData);
    };

    const handleImageUpdate = (index: number, url: string) => {
        const newImages = [...localData.carousel_images];
        newImages[index] = url;
        const newData = { ...localData, carousel_images: newImages };
        setLocalData(newData);
        onChange(newData);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-300">
            {/* Title & Description section */}
            <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-6 md:p-8 space-y-6">
                <h3 className="text-xl font-bold text-slate-800 border-b border-slate-200 pb-4">Teks Beranda</h3>

                <div className="space-y-3">
                    <Label htmlFor="title" className="text-sm font-bold text-slate-700">Judul Utama (H1)</Label>
                    <Input
                        id="title"
                        value={localData.title || ''}
                        onChange={e => handleChange('title', e.target.value)}
                        className="clay-input shadow-none border border-slate-200 text-lg h-12 rounded-xl"
                        placeholder="Contoh: Selamat Datang di Kampung KB..."
                    />
                </div>

                <div className="space-y-3">
                    <Label htmlFor="description" className="text-sm font-bold text-slate-700">Deskripsi Pendek</Label>
                    <Textarea
                        id="description"
                        value={localData.description || ''}
                        onChange={e => handleChange('description', e.target.value)}
                        className="clay-input shadow-none border border-slate-200 min-h-[120px] rounded-xl text-base resize-y"
                        placeholder="Tuliskan deksripsi singkat untuk halaman beranda..."
                    />
                </div>
            </div>

            {/* Carousel section */}
            <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                    <h3 className="text-xl font-bold text-slate-800">Galeri Beranda (Carousel)</h3>
                    <Button
                        onClick={handleAddImage}
                        variant="outline"
                        size="sm"
                        className="rounded-lg shadow-sm font-bold flex gap-2"
                    >
                        <Plus size={16} /> Tambah Slot
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {localData.carousel_images.map((imgUrl, index) => (
                        <div key={index} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative group">
                            <FileUploader
                                currentImageUrl={imgUrl}
                                onUploadComplete={(url) => handleImageUpdate(index, url)}
                                className="mb-3"
                            />
                            <Input
                                value={imgUrl}
                                onChange={e => handleImageUpdate(index, e.target.value)}
                                placeholder="https://..."
                                className="text-xs font-mono h-8 shadow-none bg-slate-50 border-slate-200 rounded-lg"
                            />
                            <button
                                onClick={() => handleRemoveImage(index)}
                                className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-slate-200 text-red-500 rounded-full flex items-center justify-center shadow-md hover:bg-red-50 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 md:opacity-100"
                                title="Hapus gambar ini"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}

                    {localData.carousel_images.length === 0 && (
                        <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-white">
                            <p className="text-slate-500 font-medium mb-4">Belum ada gambar rrousel</p>
                            <Button onClick={handleAddImage} className="clay-btn-white shadow-sm">
                                Tambahkan Gambar Pertama
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
