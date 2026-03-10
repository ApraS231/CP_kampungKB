'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Baby, Activity, BookOpen, Heart, Smile } from "lucide-react";

interface SubProgram {
    title: string;
    description: string;
    image_url?: string;
    module_url?: string;
}

interface BkbTabsProps {
    subPrograms: SubProgram[];
}

export default function BkbTabs({ subPrograms }: BkbTabsProps) {
    if (!subPrograms || subPrograms.length === 0) return null;

    // Let's create an array of icons to map to the tabs for visual flair
    const icons = [Baby, Heart, BookOpen, Activity, Smile];

    return (
        <div className="w-full mx-auto mt-6 mb-8">
            <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Layanan Sub-Program</h2>

            <Tabs defaultValue="tab-0" className="w-full">
                <TabsList className="flex flex-wrap h-auto bg-transparent gap-2 md:gap-4 justify-center mb-8 p-0">
                    {subPrograms.map((program, index) => {
                        const Icon = icons[index % icons.length];
                        return (
                            <TabsTrigger
                                key={`trigger-${index}`}
                                value={`tab-${index}`}
                                className="flex items-center gap-2 px-6 py-4 rounded-full bg-slate-50 text-slate-600 shadow-sm border border-slate-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 transition-all duration-300 hover:bg-slate-100 data-[state=active]:hover:bg-blue-700"
                            >
                                <Icon size={18} />
                                <span className="font-semibold hidden sm:inline-block">{program.title.split(' ')[1] || `Tipe ${index + 1}`}</span>
                            </TabsTrigger>
                        );
                    })}
                </TabsList>

                {subPrograms.map((program, index) => (
                    <TabsContent
                        key={`content-${index}`}
                        value={`tab-${index}`}
                        className="focus-visible:outline-none focus-visible:ring-0 mt-0 data-[state=inactive]:animate-out data-[state=active]:fade-in data-[state=inactive]:fade-out duration-300"
                    >
                        <div className="relative overflow-hidden rounded-3xl min-h-[400px] flex items-end group shadow-md border border-slate-200">
                            {/* Background Image or Fallback */}
                            {program.image_url ? (
                                <img
                                    src={program.image_url}
                                    alt={program.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="absolute inset-0 w-full h-full bg-slate-100 transition-transform duration-700 group-hover:scale-105">
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                                </div>
                            )}

                            {/* Gradient Overlay for Text Readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>

                            {/* Content Over Banner */}
                            <div className="relative z-10 p-6 w-full h-full flex flex-col items-center justify-center text-center">
                                <div className="max-w-3xl flex flex-col items-center mt-auto pb-10">
                                    <h3 className="text-3xl md:text-5xl font-black text-white mb-4 drop-shadow-sm">{program.title}</h3>
                                    <div className="text-slate-200 text-base md:text-lg leading-relaxed mb-8 line-clamp-3 md:line-clamp-none">{program.description}</div>

                                    <div className="flex flex-wrap justify-center gap-3">
                                        <button className="inline-flex items-center justify-center bg-blue-600 text-white font-semibold rounded-xl shadow-sm transition-all duration-200 border border-transparent px-6 py-2.5 hover:bg-blue-700 text-sm md:text-base">
                                            Jadwal Kegiatan
                                        </button>
                                        {program.module_url && (
                                            <a href={program.module_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl transition-all duration-200 border border-white/20 px-6 py-2.5 hover:bg-white/20 text-sm md:text-base">
                                                Modul Panduan
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}
