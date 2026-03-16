import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import ChatbotWidget from '../components/ChatbotWidget';

export default function PublicLayout() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 lg:px-12 sticky top-0 z-50">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-institutional-blue flex items-center justify-center font-bold text-white shadow-sm">
                        UDO
                    </div>
                    <span className="font-bold text-lg text-institutional-blue tracking-tight hover:text-institutional-orange transition-colors">SICEUDO</span>
                </Link>
                <nav>
                    <Link to="/estudiante/inicio" className="text-sm font-semibold px-4 py-2 bg-slate-100 text-institutional-blue rounded-lg hover:bg-institutional-blue hover:text-white transition-all shadow-sm">
                        Acceso Estudiantes
                    </Link>
                </nav>
            </header>
            <main className="flex-1 flex flex-col">
                <Outlet />
            </main>
            <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm">
                <p>&copy; 2026 Universidad de Oriente. Núcleo Anzoátegui.</p>
            </footer>
            <ChatbotWidget />
        </div>
    );
}
