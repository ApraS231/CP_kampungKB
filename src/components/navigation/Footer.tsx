'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone, Instagram, Facebook, Globe, Baby } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Footer({ config }: { config?: any }) {
    const pathname = usePathname();

    if (pathname.startsWith('/admin')) {
        return null;
    }

    const {
        site_description = "Portal resmi Kampung Keluarga Berkualitas (Kampung KB) Bestari, Desa Belimbing, Kabupaten Hulu Sungai Utara. Mewujudkan keluarga sejahtera dan berkualitas.",
        address = "Desa Belimbing, Kec. Sungai Pandan\nKabupaten Hulu Sungai Utara\nProvinsi Kalimantan Selatan, 71455",
        phone = "+62 812-3456-7890",
        email = "info@bestaribelimbing.desa.id",
        social_links = {}
    } = config || {};

    return (
        <footer className="bg-white border-t border-slate-200 pt-16 mt-20 relative overflow-hidden">
            <div className="w-[98vw] max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
                    {/* Brand Section */}
                    <div className="lg:col-span-1 space-y-6">
                        <Link href="/" className="inline-flex items-center gap-3 group">
                            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors shrink-0">
                                <Baby className="text-white w-7 h-7" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-black text-slate-800 text-xl leading-tight group-hover:text-blue-600 transition-colors">Kampung KB</span>
                                <span className="text-sm font-medium text-slate-500 mt-0.5">Bestari Belimbing</span>
                            </div>
                        </Link>
                        <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-line">
                            {site_description}
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            {social_links?.instagram && (
                                <a href={social_links.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-slate-200 hover:border-blue-200">
                                    <Instagram size={18} />
                                </a>
                            )}
                            {social_links?.facebook && (
                                <a href={social_links.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-slate-200 hover:border-blue-200">
                                    <Facebook size={18} />
                                </a>
                            )}
                            {social_links?.website && (
                                <a href={social_links.website} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-slate-200 hover:border-blue-200">
                                    <Globe size={18} />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Directory / Quick Links */}
                    <div className="space-y-6 lg:ml-auto">
                        <h4 className="font-bold text-slate-900 text-lg uppercase tracking-wider relative inline-block pb-3">
                            Direktori
                            <span className="absolute bottom-0 left-0 w-1/2 h-1 bg-blue-600 rounded-full"></span>
                        </h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><Link href="/" className="text-slate-600 hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Beranda Utama</Link></li>
                            <li><Link href="/agenda" className="text-slate-600 hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Jadwal Agenda</Link></li>
                            <li><Link href="/program/bkb" className="text-slate-600 hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Bina Keluarga Balita (BKB)</Link></li>
                            <li><Link href="/program/bkl" className="text-slate-600 hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Bina Keluarga Lansia (BKL)</Link></li>
                            <li><Link href="/program/bkr" className="text-slate-600 hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">Bina Keluarga Remaja (BKR)</Link></li>
                            <li><Link href="/program/pik-r" className="text-slate-600 hover:text-blue-600 hover:translate-x-1 inline-block transition-transform">PIK-Remaja</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-6 lg:ml-12">
                        <h4 className="font-bold text-slate-900 text-lg uppercase tracking-wider relative inline-block pb-3">
                            Informasi Kontak
                            <span className="absolute bottom-0 left-0 w-1/4 h-1 bg-blue-600 rounded-full"></span>
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-2">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                                    <MapPin size={20} />
                                </div>
                                <div className="space-y-1 mt-1">
                                    <p className="font-bold text-slate-800 text-sm">Alamat Sekretariat</p>
                                    <p className="text-slate-500 text-sm leading-relaxed whitespace-pre-line">
                                        {address}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6 flex flex-col justify-start">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0 border border-green-100">
                                        <Phone size={20} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="font-bold text-slate-800 text-sm">Telepon / WhatsApp</p>
                                        <p className="text-slate-500 text-sm">{phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
                                        <Mail size={20} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="font-bold text-slate-800 text-sm">Email Resmi</p>
                                        <p className="text-slate-500 text-sm">{email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subfooter */}
                <div className="relative border-t border-slate-200 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm text-center md:text-left font-medium">
                        &copy; {new Date().getFullYear()} Kampung KB Bestari Belimbing. Hak Cipta Dilindungi.
                    </p>
                    <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
                        <Link href="/privacy" className="hover:text-blue-600 transition-colors">Kebijakan Privasi</Link>
                        <Link href="/terms" className="hover:text-blue-600 transition-colors">Syarat & Ketentuan</Link>
                        <Link href="/admin/login" className="hover:text-blue-600 transition-colors">Login Admin</Link>
                    </div>
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        </footer>
    );
}
