import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LiquidNavbar from "@/components/navigation/LiquidNavbar";
import Footer from "@/components/navigation/Footer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
    title: {
        default: "Kampung KB Bestari Belimbing",
        template: "%s | Kampung KB Bestari",
    },
    description: "Portal resmi Kampung Keluarga Berkualitas (Kampung KB) Bestari Belimbing Hulu Sungai Utara.",
    keywords: ["kampung kb", "bestari", "belimbing", "hsu", "bkkbn", "keluarga berencana"],
    openGraph: {
        title: "Kampung KB Bestari Belimbing",
        description: "Portal resmi Kampung Keluarga Berkualitas (Kampung KB) Bestari Belimbing Hulu Sungai Utara.",
        siteName: "Kampung KB Bestari",
        locale: "id_ID",
        type: "website",
    },
};

import { getConfig } from "@/lib/data";

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const config = await getConfig();

    return (
        <html lang="id">
            <body
                className={`${inter.variable} font-sans antialiased`}
            >
                <div className="relative flex min-h-screen flex-col overflow-x-hidden">
                    {/* Ambient Background Elements for Liquid Glass enhancement */}
                    <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 blur-[100px] -z-10 pointer-events-none"></div>
                    <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-clay-accent/10 blur-[120px] -z-10 pointer-events-none"></div>
                    <div className="fixed top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-sky-100/30 blur-[90px] -z-10 pointer-events-none"></div>

                    <LiquidNavbar />
                    <div className="flex-1 min-h-screen">{children}</div>
                    <Footer config={config.footer} />
                </div>
                <Toaster position="bottom-right" />
            </body>
        </html>
    );
}
