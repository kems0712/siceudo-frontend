import React from 'react';
import { useStore } from '../../store/useStore';
import { User, Bell, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Inicio() {
    const { user, noticias } = useStore();

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-br from-institutional-blue to-blue-900 rounded-3xl p-8 lg:p-12 text-white shadow-xl overflow-hidden relative group">
                <User className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-80 h-80 text-white opacity-5 group-hover:scale-110 transition-transform duration-700" />
                <h2 className="text-3xl lg:text-4xl font-black mb-4 relative z-10 tracking-tight">¡Bienvenido de nuevo,<br /><span className="text-institutional-orange">{user.nombres}</span>!</h2>
                <p className="text-blue-100 mb-8 max-w-xl relative z-10 text-lg leading-relaxed">Este es su panel de control estudiantil oficial. Desde aquí podrá consultar su rendimiento histórico, procesar solicitudes e interactuar con sus asignaturas rápidamente.</p>
                <div className="flex flex-wrap gap-4 relative z-10">
                    <div className="bg-white/10 px-5 py-3 rounded-xl backdrop-blur-md border border-white/20 shadow-inner">
                        <span className="block text-[11px] uppercase tracking-widest text-blue-200 font-bold mb-1">Estatus Actual</span>
                        <span className="font-bold text-lg">{user.estatus}</span>
                    </div>
                    <div className="bg-white/10 px-5 py-3 rounded-xl backdrop-blur-md border border-white/20 shadow-inner">
                        <span className="block text-[11px] uppercase tracking-widest text-blue-200 font-bold mb-1">Especialidad</span>
                        <span className="font-bold text-lg">{user.especialidad}</span>
                    </div>
                </div>
            </div>

            <div className="pt-4">
                <h3 className="text-xl font-bold text-slate-800 flex items-center justify-between border-b border-slate-200 pb-3 mb-6">
                    <span className="flex items-center gap-2">
                        <Bell className="w-5 h-5 text-institutional-orange" /> Últimos Avisos de DACE
                    </span>
                    <Link to="/" className="text-sm font-medium text-institutional-blue hover:underline">Ver todas</Link>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {noticias.slice(0, 3).map(noticia => (
                        <div key={noticia.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-institutional-blue bg-blue-50 px-2.5 py-1 rounded inline-block mb-3">{noticia.categoria}</span>
                            <h4 className="font-bold text-slate-800 mb-3 leading-snug">{noticia.titulo}</h4>
                            <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed mb-4">{noticia.resumen}</p>
                            <button className="text-sm font-semibold text-institutional-orange flex items-center gap-1 hover:text-orange-600 transition-colors">
                                Leer comunicado <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
