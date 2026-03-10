'use client';

import { useState, useRef } from 'react';
import { UploadCloud, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import imageCompression from 'browser-image-compression';

interface FileUploaderProps {
    onUploadComplete: (url: string) => void;
    currentImageUrl?: string;
    className?: string;
}

export default function FileUploader({ onUploadComplete, currentImageUrl, className = '' }: FileUploaderProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(currentImageUrl || null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const originalFile = e.target.files?.[0];
        if (!originalFile) return;

        // Check type
        if (!originalFile.type.startsWith('image/')) {
            toast.error('Gagal: Hanya file gambar yang diperbolehkan');
            return;
        }

        setIsUploading(true);

        try {
            // Options for compression
            const options = {
                maxSizeMB: 1, // Max 1 MB
                maxWidthOrHeight: 1920,
                useWebWorker: true,
                fileType: 'image/webp', // Convert to WebP for better compression
            };

            // Compress the image
            const compressedFile = await imageCompression(originalFile, options);

            // Show local preview immediately from compressed file
            const localUrl = URL.createObjectURL(compressedFile);
            setPreviewUrl(localUrl);

            const formData = new FormData();
            formData.append('file', compressedFile);

            // Create random filename to avoid collisions, enforce webp extension if changed
            const ext = options.fileType === 'image/webp' ? 'webp' : compressedFile.name.split('.').pop();
            const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;

            const response = await fetch(`/api/upload?filename=${filename}`, {
                method: 'POST',
                body: compressedFile, // We can just send the compressed file body directly since API expects it
            });

            if (!response.ok) throw new Error('Upload failed');

            const blob = await response.json();

            onUploadComplete(blob.url);
            setPreviewUrl(blob.url);
            toast.success('Gambar berhasil diunggah dan dikompres');

        } catch (error) {
            console.error(error);
            toast.error('Terjadi kesalahan saat mengunggah atau mengompres gambar');
            setPreviewUrl(currentImageUrl || null); // Revert to previous image
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const removeImage = () => {
        setPreviewUrl(null);
        onUploadComplete('');
    };

    return (
        <div className={`relative ${className}`}>
            {previewUrl ? (
                <div className="relative group w-full aspect-video rounded-xl overflow-hidden shadow-sm border border-slate-200">
                    <img
                        src={previewUrl}
                        alt="Preview"
                        className={`w-full h-full object-cover transition-opacity ${isUploading ? 'opacity-50' : 'opacity-100'}`}
                    />
                    {isUploading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm">
                            <Loader2 className="w-8 h-8 animate-spin text-clay-accent drop-shadow-md" />
                        </div>
                    )}
                    {!isUploading && (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                            <button
                                type="button"
                                onClick={removeImage}
                                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-transform hover:scale-110"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <label className="w-full aspect-video flex flex-col items-center justify-center border-2 border-dashed border-clay-accent-light/50 bg-blue-50/50 hover:bg-blue-50/80 rounded-xl cursor-pointer transition-colors group">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-clay-accent shadow-sm mb-3 group-hover:scale-110 transition-transform">
                        <UploadCloud size={24} />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">Pilih atau letakkan gambar</span>
                    <span className="text-xs text-slate-500 mt-1">PNG, JPG, WebP max 5MB</span>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </label>
            )}
        </div>
    );
}
