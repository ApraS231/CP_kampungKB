'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Loader2, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginForm() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!password) {
            setError('Password wajib diisi');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            const data = await res.json();

            if (data.success) {
                // Refresh the page to trigger layout re-render and hide login
                router.refresh();
            } else {
                setError(data.error || 'Password salah');
            }
        } catch (err) {
            setError('Terjadi kesalahan sistem. Coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="clay-card-white p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-2xl -mt-10 -mr-10"></div>

                    <div className="flex justify-center mb-8 relative z-10">
                        <div className="w-20 h-20 bg-clay-bg rounded-full flex items-center justify-center shadow-inner border border-white/50">
                            <Lock size={32} className="text-clay-accent" />
                        </div>
                    </div>

                    <div className="text-center mb-8 relative z-10">
                        <h1 className="text-2xl font-black text-slate-800 mb-2">Admin Panel</h1>
                        <p className="text-slate-500 font-medium">Kampung KB Bestari Belimbing</p>
                    </div>

                    <form onSubmit={handleLogin} className="relative z-10 space-y-6">
                        <div className="space-y-2">
                            <div className="relative">
                                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <Input
                                    type="password"
                                    placeholder="Masukkan password admin..."
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                                    disabled={loading}
                                    className="clay-input pl-12 h-14 rounded-2xl text-slate-700 font-medium shadow-none border border-slate-200 focus:border-clay-accent focus:shadow-[0_0_0_2px_rgba(59,130,246,0.1)]"
                                />
                            </div>
                            {error && (
                                <p className="text-red-500 text-sm font-medium px-2 animate-in fade-in slide-in-from-top-1">
                                    {error}
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full clay-btn-blue h-14 rounded-2xl text-base shadow-sm"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Verifikasi...
                                </>
                            ) : (
                                'Masuk Dashboard'
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
