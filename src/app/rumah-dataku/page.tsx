import { ClaySkeleton } from "@/components/ui/ClaySkeleton";

export default function RumahDatakuPage() {
    return (
        <main className="min-h-screen p-8 pt-28 md:pt-32 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Rumah Dataku Bestari</h1>
            <p className="text-lg text-slate-600 mb-12">Sedang dalam pengembangan dan integrasi API...</p>

            <div className="w-full max-w-2xl grid gap-6">
                <ClaySkeleton className="h-32 w-full" />
                <div className="grid grid-cols-2 gap-6">
                    <ClaySkeleton className="h-48 w-full" />
                    <ClaySkeleton className="h-48 w-full" />
                </div>
                <ClaySkeleton className="h-12 w-3/4 mx-auto" />
            </div>
        </main>
    );
}
