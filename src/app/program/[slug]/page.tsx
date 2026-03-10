import { getConfig } from "@/lib/data";
import { notFound } from "next/navigation";
import BentoGallery from "@/components/bento/BentoGallery";
import BkbTabs from "@/components/program/BkbTabs";
import GsapCarousel from "@/components/carousel/GsapCarousel";
import MiniAgendaCalendar from "@/components/calendar/MiniAgendaCalendar";
import { Database } from "lucide-react";

export default async function ProgramPage({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    const resolvedParams = await params;
    const config = await getConfig();

    const program = config.programs[resolvedParams.slug];

    if (!program) {
        notFound();
    }

    // Special Case: Rumah Dataku Bestari (Empty state waiting for API)
    if (resolvedParams.slug === 'rumah_dataku_bestari') {
        return (
            <main className="min-h-screen p-4 md:p-8 pt-28 md:pt-32 max-w-7xl mx-auto flex flex-col gap-8 justify-center items-center">
                <div className="clay-card-white p-12 text-center rounded-[3rem] w-full max-w-3xl flex flex-col items-center justify-center min-h-[50vh]">
                    <div className="w-24 h-24 bg-blue-50 text-clay-accent rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <Database size={40} />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">{program.title}</h1>
                    <p className="text-slate-500 text-lg max-w-lg">
                        Halaman integrasi data statistik. Data akan dimuat melalui koneksi API di waktu yang akan datang.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen p-4 md:p-8 pt-28 md:pt-32 max-w-7xl mx-auto flex flex-col gap-10">
            {/* Hero Banner Area */}
            <div className="clay-card-blue p-8 md:p-12 text-center rounded-[2.5rem] relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
                {/* Decorative blob */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-32 h-32 bg-blue-900/10 rounded-full blur-xl"></div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 relative z-10 leading-tight">{program.title}</h1>
                <p className="text-blue-100 max-w-2xl mx-auto text-lg md:text-xl font-medium relative z-10">Program Integrasi Kampung KB Bestari Belimbing</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Main Content Area (Bento & Carousel & Tabs) */}
                <div className="lg:col-span-8 flex flex-col gap-10">
                    {/* Bento Grid Gallery for Introduction and Stats */}
                    {program.bento_intro && program.bento_intro.length > 0 && (
                        <BentoGallery items={program.bento_intro} />
                    )}
                </div>

                {/* Sidebar Area (Mini Calendar) */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="sticky top-24">
                        <MiniAgendaCalendar agendas={program.agendas || []} programName={program.title} />
                    </div>
                </div>
            </div>

            {/* Sub Programs Tabs (Full width below grid) */}
            {program.sub_programs && program.sub_programs.length > 0 && (
                <div className="mt-4 pt-10 border-t border-slate-200">
                    <BkbTabs subPrograms={program.sub_programs} />
                </div>
            )}

            {/* Carousel Full Width at the bottom if available */}
            {program.carousel_images && program.carousel_images.length > 0 && (
                <div className="mt-8 pt-8 border-t border-slate-100/50">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 text-center uppercase tracking-wider">Dokumentasi Kegiatan</h2>
                    <GsapCarousel images={program.carousel_images} />
                </div>
            )}
        </main>
    );
}
