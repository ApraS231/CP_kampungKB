'use client';

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FooterConfig {
    site_description: string;
    address: string;
    phone: string;
    email: string;
    social_links: {
        instagram?: string;
        facebook?: string;
        website?: string;
    };
}

interface FooterFormProps {
    config: FooterConfig;
    onChange: (newData: FooterConfig) => void;
}

export default function FooterForm({ config, onChange }: FooterFormProps) {
    // If config is somehow undefined, initialize it with sensible defaults
    const currentConfig = config || {
        site_description: '',
        address: '',
        phone: '',
        email: '',
        social_links: { instagram: '', facebook: '', website: '' }
    };

    const handleChange = (field: keyof FooterConfig, value: string) => {
        onChange({ ...currentConfig, [field]: value });
    };

    const handleSocialChange = (platform: 'instagram' | 'facebook' | 'website', value: string) => {
        onChange({
            ...currentConfig,
            social_links: {
                ...(currentConfig.social_links || {}),
                [platform]: value
            }
        });
    };

    return (
        <div className="space-y-8 max-w-4xl">
            <div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">Pengaturan Footer</h2>
                <p className="text-slate-500 text-sm mb-6">Kelola informasi kontak dan tautan yang muncul di bagian bawah website.</p>

                <div className="space-y-6 bg-slate-50 border border-slate-100 p-6 rounded-2xl shadow-sm">
                    {/* General Info */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-clay-accent border-b border-slate-200 pb-2">Informasi Umum</h3>

                        <div>
                            <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Deskripsi Singkat</Label>
                            <Textarea
                                value={currentConfig.site_description}
                                onChange={(e) => handleChange('site_description', e.target.value)}
                                className="bg-white border-slate-200 min-h-[100px]"
                                placeholder="Portal resmi Kampung Keluarga Berkualitas..."
                            />
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4 pt-4">
                        <h3 className="font-semibold text-clay-accent border-b border-slate-200 pb-2">Kontak & Alamat</h3>

                        <div>
                            <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Alamat Sekretariat</Label>
                            <Textarea
                                value={currentConfig.address}
                                onChange={(e) => handleChange('address', e.target.value)}
                                className="bg-white border-slate-200 min-h-[80px]"
                                placeholder="Alamat lengkap..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Nomor Telepon / WhatsApp</Label>
                                <Input
                                    value={currentConfig.phone}
                                    onChange={(e) => handleChange('phone', e.target.value)}
                                    className="bg-white border-slate-200"
                                    placeholder="+62 8xx-xxxx-xxxx"
                                />
                            </div>
                            <div>
                                <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Email Resmi</Label>
                                <Input
                                    type="email"
                                    value={currentConfig.email}
                                    onChange={(e) => handleChange('email', e.target.value)}
                                    className="bg-white border-slate-200"
                                    placeholder="email@desa.id"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-4 pt-4">
                        <h3 className="font-semibold text-clay-accent border-b border-slate-200 pb-2">Media Sosial (Opsional)</h3>

                        <div className="space-y-4">
                            <div>
                                <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Tautan Instagram</Label>
                                <Input
                                    value={currentConfig.social_links?.instagram || ''}
                                    onChange={(e) => handleSocialChange('instagram', e.target.value)}
                                    className="bg-white border-slate-200"
                                    placeholder="https://instagram.com/..."
                                />
                            </div>
                            <div>
                                <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Tautan Facebook</Label>
                                <Input
                                    value={currentConfig.social_links?.facebook || ''}
                                    onChange={(e) => handleSocialChange('facebook', e.target.value)}
                                    className="bg-white border-slate-200"
                                    placeholder="https://facebook.com/..."
                                />
                            </div>
                            <div>
                                <Label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Tautan Website (Global)</Label>
                                <Input
                                    value={currentConfig.social_links?.website || ''}
                                    onChange={(e) => handleSocialChange('website', e.target.value)}
                                    className="bg-white border-slate-200"
                                    placeholder="https://gayahidup.BKKBN.go.id"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
