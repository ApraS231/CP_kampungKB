import { getConfig } from "@/lib/data";
import GsapCarousel from "@/components/carousel/GsapCarousel";
import Link from "next/link";
import { ArrowRight, Calendar, Users, Baby, HeartHandshake, Briefcase, Flame } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function Home() {
  const config = await getConfig();

  const programIcons: Record<string, any> = {
    bkb: Baby,
    bkl: HeartHandshake,
    bkr: Users,
    uppks: Briefcase,
    pik_r: Flame
  };

  return (
    <main className="min-h-screen p-4 md:p-8 pt-28 md:pt-32 max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
      {/* Hero Section */}
      <section className="relative w-full rounded-3xl p-8 md:p-16 lg:p-20 text-center bg-white border border-slate-200 shadow-sm">

        {/* Inner Content */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 mb-8">
            <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600"></span>
            <span className="text-sm font-semibold tracking-wide text-slate-700 uppercase">Keluarga Berkualitas</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight max-w-4xl tracking-tight">
            {config.beranda.title}
          </h1>

          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
            {config.beranda.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/agenda" className="px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-lg shadow-sm hover:bg-blue-700 transition-colors duration-200">
              Lihat Agenda
            </Link>
            <Link href="/program/bkb" className="px-8 py-3.5 rounded-xl bg-white text-slate-700 font-semibold text-lg shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors duration-200">
              Jelajahi Program
            </Link>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="w-full relative rounded-3xl overflow-hidden shadow-sm border border-slate-200">
        <GsapCarousel images={config.beranda.carousel_images} autoplay={true} interval={4000} />
      </section>

      {/* Program Highlights */}
      <section className="w-full relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">Layanan Program</h2>
            <p className="text-slate-500 mt-2 text-lg">Inisiatif unggulan untuk kesejahteraan keluarga.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {Object.entries(config.programs).map(([key, program]: [string, any]) => {
            const Icon = programIcons[key] || Users;
            return (
              <Link
                href={`/program/${key}`}
                key={key}
                className="group relative flex flex-col items-center p-6 md:p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 ease-out overflow-hidden"
              >
                <div className="relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center mb-4 md:mb-5 group-hover:bg-blue-50 transition-colors duration-300 overflow-hidden">
                  {program.icon_url ? (
                    <img src={program.icon_url} alt={program.title} className="w-full h-full object-contain p-2 md:p-3" />
                  ) : (
                    <Icon size={32} strokeWidth={1.5} className="md:w-9 md:h-9" />
                  )}
                </div>
                <h3 className="relative z-10 font-bold text-base md:text-lg text-slate-800 group-hover:text-blue-600 transition-colors text-center">{program.title}</h3>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Agenda Terdekat */}
      <section className="w-full pb-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">Agenda Terdekat</h2>
            <p className="text-slate-500 mt-2 text-lg">Jadwal kegiatan kemasyarakatan terbaru.</p>
          </div>
          <Link href="/agenda" className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 hover:text-blue-600 transition-colors">
            Lihat Semua <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {config.agenda_global.slice(0, 3).map((agenda: any, i: number) => (
            <div key={i} className="flex flex-col relative bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 group">
              <div className="flex justify-between items-start mb-6">
                <div className="flex flex-col bg-slate-50 rounded-xl px-4 py-2 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Jadwal</span>
                  <span className="text-sm md:text-base font-bold text-blue-600">{formatDate(agenda.date)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600 font-medium text-xs md:text-sm bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  <Calendar size={14} className="text-slate-400" /> {agenda.time}
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">{agenda.title}</h3>
              <p className="text-slate-600 line-clamp-3 leading-relaxed flex-1 text-sm md:text-base">{agenda.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
