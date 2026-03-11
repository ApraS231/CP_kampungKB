'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Loader2, Plus, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from 'sonner';

import BerandaForm from '@/components/admin/forms/BerandaForm';
import AgendaForm from '@/components/admin/forms/AgendaForm';
import ProgramForm from '@/components/admin/forms/ProgramForm';
import FooterForm from '@/components/admin/forms/FooterForm';

export default function AdminDashboardPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [config, setConfig] = useState<any>(null);

    // Active Tab/Program State
    const [activeTab, setActiveTab] = useState('beranda');
    const [activeProgramKey, setActiveProgramKey] = useState<string>('');

    // New Program Dialog State
    const [isAddProgramOpen, setIsAddProgramOpen] = useState(false);
    const [newProgramSlug, setNewProgramSlug] = useState('');
    const [newProgramTitle, setNewProgramTitle] = useState('');

    useEffect(() => {
        // Fetch initial config from API
        fetch('/api/config')
            .then(res => res.json())
            .then(data => {
                setConfig(data);
                setLoading(false);

                // Set initial active program if exist
                const pKeys = Object.keys(data.programs || {});
                if (pKeys.length > 0) setActiveProgramKey(pKeys[0]);
            })
            .catch(err => {
                toast.error('Gagal mengambil data konfigurasi');
                setLoading(false);
            });
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch('/api/config', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(config),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success(data.message || 'Konfigurasi berhasil disimpan!');
            } else {
                toast.error(data.error || 'Gagal menyimpan konfigurasi');
            }
        } catch (err) {
            toast.error('Terjadi kesalahan jaringan');
        } finally {
            setSaving(false);
        }
    };

    const handleAddProgram = () => {
        if (!newProgramSlug.trim() || !newProgramTitle.trim()) {
            toast.error('Slug dan Nama Program harus diisi!');
            return;
        }

        const formattedSlug = newProgramSlug.toLowerCase().replace(/[^a-z0-9_]/g, '_');

        if (config.programs[formattedSlug]) {
            toast.error('Program dengan slug ini sudah ada!');
            return;
        }

        setConfig({
            ...config,
            programs: {
                ...config.programs,
                [formattedSlug]: {
                    title: newProgramTitle,
                    bento_intro: [],
                    carousel_images: [],
                    sub_programs: [],
                    agendas: []
                }
            }
        });

        toast.success(`Program ${newProgramTitle} berhasil ditambahkan!`);
        setIsAddProgramOpen(false);
        setNewProgramSlug('');
        setNewProgramTitle('');
        setActiveTab('programs');
        setActiveProgramKey(formattedSlug);
    };

    if (loading || !config) {
        return (
            <div className="flex flex-col items-center justify-center p-24">
                <Loader2 className="h-10 w-10 animate-spin text-clay-accent mb-4" />
                <p className="text-slate-500 font-medium">Memuat konfigurasi...</p>
            </div>
        );
    }

    const programKeys = Object.keys(config.programs || {});

    // Ensure we have a valid selected program when switching to programs tab
    const handleTabChange = (value: string) => {
        setActiveTab(value);
        if (value === 'programs' && programKeys.length > 0 && !activeProgramKey) {
            setActiveProgramKey(programKeys[0]);
        }
    };

    return (
        <div className="flex flex-col gap-6 relative">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Manajemen Konten</h1>
                    <p className="text-slate-500 text-sm">Sesuaikan data untuk ditampilkan pada halaman publik.</p>
                </div>

                <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="clay-btn-blue h-12 px-6 rounded-xl flex items-center gap-2 shadow-sm"
                >
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    <span>Simpan Perubahan</span>
                </Button>
            </div>

            <div className="clay-card-white p-6 md:p-8 rounded-[2rem]">
                <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <TabsList className="flex bg-slate-100/50 p-1.5 rounded-2xl gap-2 w-full md:w-auto">
                            <TabsTrigger value="beranda" className="rounded-xl px-4 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-clay-accent font-medium transition-all flex-1 md:flex-none">Beranda</TabsTrigger>
                            <TabsTrigger value="agenda" className="rounded-xl px-4 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-clay-accent font-medium transition-all flex-1 md:flex-none">Agenda</TabsTrigger>
                            <TabsTrigger value="programs" className="rounded-xl px-4 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-clay-accent font-medium transition-all flex-1 md:flex-none">Program</TabsTrigger>
                            <TabsTrigger value="footer" className="rounded-xl px-4 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-clay-accent font-medium transition-all flex-1 md:flex-none">Footer</TabsTrigger>
                        </TabsList>

                        <div className="flex items-center gap-3 w-full md:w-auto">
                            {/* Show Program Selector only when Programs tab is active */}
                            {activeTab === 'programs' && programKeys.length > 0 && (
                                <Select value={activeProgramKey} onValueChange={(val) => setActiveProgramKey(val || '')}>
                                    <SelectTrigger className="w-full md:w-[240px] bg-white border-slate-200 h-10 rounded-xl">
                                        <SelectValue placeholder="Pilih Program" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-[300px]">
                                        {programKeys.map((key) => (
                                            <SelectItem key={key} value={key} className="uppercase font-medium">
                                                {key.replace(/_/g, ' ')}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}

                            <Button
                                onClick={() => setIsAddProgramOpen(true)}
                                className="clay-btn-white whitespace-nowrap border border-slate-200 shrink-0 h-10 px-4 rounded-xl"
                            >
                                <Plus size={16} className="mr-2" /> Tambah Program
                            </Button>
                        </div>
                    </div>

                    <TabsContent value="beranda" className="animate-in fade-in duration-300">
                        <BerandaForm config={config.beranda} onChange={(newData) => setConfig({ ...config, beranda: newData })} />
                    </TabsContent>

                    <TabsContent value="agenda" className="animate-in fade-in duration-300">
                        <AgendaForm config={config.agenda_global} onChange={(newData) => setConfig({ ...config, agenda_global: newData })} />
                    </TabsContent>

                    <TabsContent value="programs" className="animate-in fade-in duration-300">
                        {programKeys.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                                <p className="text-slate-500 mb-4 text-center">Belum ada program yang ditambahkan.</p>
                                <Button onClick={() => setIsAddProgramOpen(true)} className="clay-btn-blue rounded-xl">
                                    <Plus size={16} className="mr-2" /> Tambah Program Pertama
                                </Button>
                            </div>
                        ) : activeProgramKey ? (
                            <ProgramForm
                                key={activeProgramKey} // Force re-mount on program change
                                programKey={activeProgramKey}
                                config={config.programs[activeProgramKey]}
                                onChange={(newData) => setConfig({ ...config, programs: { ...config.programs, [activeProgramKey]: newData } })}
                            />
                        ) : null}
                    </TabsContent>

                    <TabsContent value="footer" className="animate-in fade-in duration-300">
                        <FooterForm
                            config={config.footer}
                            onChange={(newData) => setConfig({ ...config, footer: newData })}
                        />
                    </TabsContent>
                </Tabs>
            </div>

            {/* Add Program Dialog */}
            <Dialog open={isAddProgramOpen} onOpenChange={setIsAddProgramOpen}>
                <DialogContent className="sm:max-w-md rounded-3xl p-6 border-none shadow-clay-white bg-clay-surface">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold flex flex-col gap-1 text-slate-800">
                            Tambah Program Baru
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="program-title" className="font-bold text-slate-700">Nama Lengkap Program</Label>
                            <Input
                                id="program-title"
                                placeholder="Misal: Bina Keluarga Lansia"
                                className="clay-input"
                                value={newProgramTitle}
                                onChange={(e) => {
                                    setNewProgramTitle(e.target.value);
                                    // Auto-generate slug if it's empty
                                    if (!newProgramSlug) {
                                        setNewProgramSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '_'));
                                    }
                                }}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="program-slug" className="font-bold text-slate-700">Slug (URL Singkat)</Label>
                            <Input
                                id="program-slug"
                                placeholder="Misal: bkl_sehat"
                                className="clay-input font-mono text-sm"
                                value={newProgramSlug}
                                onChange={(e) => setNewProgramSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '_'))}
                            />
                            <p className="text-xs text-slate-500">Slug harus unik, tanpa spasi, menggunakan huruf kecil dan underscore (_).</p>
                        </div>
                    </div>

                    <DialogFooter className="flex gap-2 justify-end sm:justify-end">
                        <Button
                            variant="ghost"
                            onClick={() => setIsAddProgramOpen(false)}
                            className="rounded-xl font-bold text-slate-500"
                        >
                            Batal
                        </Button>
                        <Button
                            onClick={handleAddProgram}
                            className="clay-btn-blue rounded-xl"
                        >
                            Simpan Program
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
