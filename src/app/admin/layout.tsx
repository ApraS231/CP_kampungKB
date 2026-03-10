import { cookies } from 'next/headers';
import LoginForm from '@/components/admin/LoginForm';

export const metadata = {
    title: 'Admin Panel - Kampung KB Bestari Belimbing',
    description: 'Sistem Manajemen Data dan Konfigurasi Website Kampung KB Bestari Belimbing',
};

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const cookieStore = await cookies();
    const isAuthenticated = cookieStore.has('admin_auth');

    // If not authenticated, show the login form instead of the children
    if (!isAuthenticated) {
        return <LoginForm />;
    }

    // If authenticated, render the admin dashboard layout
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Top Navbar for Admin */}
            <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
                <div className="flex h-16 items-center px-4 md:px-8 max-w-7xl mx-auto justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-clay-accent text-white flex items-center justify-center font-bold">KB</div>
                        <span className="font-bold text-slate-800">Admin Panel</span>
                    </div>

                    <div className="flex flex-row items-center gap-6">
                        <a href="/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-clay-accent hover:text-clay-accent-light transition-colors flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                            <span className="hidden sm:inline">Lihat Web</span>
                        </a>
                        <form action="/api/auth/logout" method="POST">
                            <button type="submit" className="text-sm font-medium text-slate-500 hover:text-red-500 transition-colors">
                                Keluar
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            {/* Main Admin Content */}
            <div className="max-w-7xl mx-auto p-4 md:p-8">
                {children}
            </div>
        </div>
    );
}
