import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Menu, Calendar, Download, HelpCircle, FileText } from 'lucide-react';

export default function StudentLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar - Ocultable en móvil */}
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 lg:ml-72 transition-all duration-300">

                {/* Topbar */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-md text-slate-500 hover:bg-slate-100 transition-colors"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <h1 className="text-xl font-semibold text-slate-800 hidden sm:block">Portal Estudiantil</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-institutional-blue flex items-center justify-center text-white font-medium text-sm shadow-sm">
                                JD
                            </div>
                            <span className="text-sm font-medium text-slate-700 hidden sm:block select-none">Juan Doe</span>
                        </div>
                    </div>
                </header>

                {/* Content Wrapper */}
                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
                    <div className="flex flex-col xl:flex-row gap-8 max-w-7xl mx-auto">
                        {/* Main Router Outlet */}
                        <div className="flex-1 min-w-0">
                            <Outlet />
                        </div>

                        {/* Right Panel / Widgets */}
                        <aside className="w-full xl:w-80 shrink-0 space-y-6">

                            {/* Calendario Académico */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="bg-institutional-blue/5 p-4 border-b border-slate-200 flex items-center gap-2 text-institutional-blue">
                                    <Calendar className="w-5 h-5" />
                                    <h3 className="font-semibold">Calendario Académico</h3>
                                </div>
                                <div className="p-4 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="text-sm">
                                            <p className="font-semibold text-slate-800">Inscripción Regulares</p>
                                            <p className="text-slate-500">Semestre 2026-I</p>
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider bg-green-100 text-green-700 px-2 py-0.5 rounded-md">Activo</span>
                                    </div>
                                    <div className="flex justify-between items-start">
                                        <div className="text-sm">
                                            <p className="font-semibold text-slate-800">Carga de Notas</p>
                                            <p className="text-slate-500">Cierre de actas</p>
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 px-2 py-0.5 rounded-md">Próximo</span>
                                    </div>
                                </div>
                            </div>

                            {/* Descargas Rápidas */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="bg-institutional-blue/5 p-4 border-b border-slate-200 flex items-center gap-2 text-institutional-blue">
                                    <Download className="w-5 h-5" />
                                    <h3 className="font-semibold">Accesos Rápidos</h3>
                                </div>
                                <div className="p-2">
                                    <button className="w-full flex items-center gap-3 p-2 text-sm font-medium text-slate-600 hover:text-institutional-blue hover:bg-blue-50 rounded-lg transition-colors text-left group">
                                        <FileText className="w-4 h-4 text-slate-400 group-hover:text-institutional-blue" /> Horarios de Clases
                                    </button>
                                    <button className="w-full flex items-center gap-3 p-2 text-sm font-medium text-slate-600 hover:text-institutional-blue hover:bg-blue-50 rounded-lg transition-colors text-left group">
                                        <FileText className="w-4 h-4 text-slate-400 group-hover:text-institutional-blue" /> Pensum de Estudios
                                    </button>
                                    <button className="w-full flex items-center gap-3 p-2 text-sm font-medium text-slate-600 hover:text-institutional-blue hover:bg-blue-50 rounded-lg transition-colors text-left group">
                                        <FileText className="w-4 h-4 text-slate-400 group-hover:text-institutional-blue" /> Instructivo Nuevo Ingreso
                                    </button>
                                </div>
                            </div>

                            {/* Soporte */}
                            <div className="bg-gradient-to-br from-institutional-blue to-blue-900 rounded-xl shadow-lg p-5 text-white relative overflow-hidden group">
                                <div className="absolute right-0 top-0 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
                                    <HelpCircle className="w-32 h-32" />
                                </div>
                                <h3 className="font-semibold mb-2 relative z-10 flex items-center gap-2">
                                    <HelpCircle className="w-5 h-5" />
                                    ¿Necesita ayuda?
                                </h3>
                                <p className="text-blue-100 text-sm relative z-10 mb-4 leading-relaxed">
                                    Comuníquese con soporte técnico DACE para problemas con el sistema.
                                </p>
                                <a href="mailto:compu.anzoategui@udo.edu.ve" className="block w-full text-center bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors relative z-10 backdrop-blur-sm">
                                    compu.anzoategui@udo.edu.ve
                                </a>
                            </div>

                        </aside>
                    </div>
                </main>
            </div>
        </div>
    );
}
