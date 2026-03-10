import { getConfig } from "@/lib/data";
import AgendaCalendar from "@/components/calendar/AgendaCalendar";

export default async function AgendaPage() {
    const config = await getConfig();

    return (
        <main className="min-h-screen p-4 md:p-8 pt-28 md:pt-32 max-w-7xl mx-auto">
            <div className="clay-card-blue p-8 md:p-12 mb-12 text-center rounded-[2.5rem]">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Agenda Harian</h1>
                <p className="text-blue-100 max-w-2xl mx-auto text-lg">Jadwal lengkap aktivitas dan program kegiatan Kampung KB Bestari Belimbing.</p>
            </div>

            <AgendaCalendar agendas={config.agenda_global} />
        </main>
    );
}
