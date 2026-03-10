import { ClaySkeleton } from "@/components/ui/ClaySkeleton";

export default function Loading() {
    return (
        <main className="min-h-screen p-4 md:p-8 pt-28 md:pt-32 max-w-7xl mx-auto flex flex-col gap-12">
            {/* Hero Skeleton (Beranda/Program) */}
            <div className="clay-card-white p-8 md:p-12 rounded-[2.5rem] w-full h-[250px] flex flex-col items-center justify-center gap-6">
                <ClaySkeleton className="h-12 w-3/4 max-w-[600px] mb-2" />
                <ClaySkeleton className="h-6 w-full max-w-[800px]" />
                <ClaySkeleton className="h-6 w-5/6 max-w-[700px]" />
            </div>

            {/* Grid Skeleton */}
            <div className="w-full mt-4">
                <div className="flex justify-between items-end mb-8 px-4">
                    <ClaySkeleton className="h-10 w-48" />
                    <ClaySkeleton className="h-6 w-24" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ClaySkeleton className="h-48 rounded-3xl" />
                    <ClaySkeleton className="h-48 rounded-3xl hidden md:block" />
                    <ClaySkeleton className="h-48 rounded-3xl hidden md:block" />
                </div>
            </div>
        </main>
    );
}
