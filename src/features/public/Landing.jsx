import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Newspaper, ArrowRight, Lock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Landing() {
    const { noticias, login } = useStore();
    const navigate = useNavigate();
    const [cedula, setCedula] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(cedula, password);
            toast.success('Sesión iniciada correctamente');
            navigate('/estudiante/inicio');
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Noticias Section */}
            <div className="lg:col-span-2 space-y-8">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                    <Newspaper className="w-8 h-8 text-institutional-blue" />
                    <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Cartelera de Noticias</h2>
                </div>

                <div className="grid gap-6">
                    {noticias.map((noticia) => (
                        <article key={noticia.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-bold text-institutional-blue bg-blue-50 px-3 py-1 rounded-full tracking-wide">
                                    {noticia.categoria}
                                </span>
                                <span className="text-sm font-medium text-slate-500">{noticia.fecha}</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-institutional-blue transition-colors">
                                {noticia.titulo}
                            </h3>
                            <p className="text-slate-600 leading-relaxed mb-6 flex-1">
                                {noticia.resumen}
                            </p>
                            <button className="flex items-center gap-2 text-sm font-semibold text-institutional-orange hover:text-orange-600 transition-colors w-max">
                                Leer más <ArrowRight className="w-4 h-4" />
                            </button>
                        </article>
                    ))}
                </div>
            </div>

            {/* Login Sidebar */}
            <div className="relative">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 lg:sticky lg:top-24">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                        <Lock className="w-8 h-8 text-institutional-blue" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Acceso Estudiantil</h3>
                    <p className="text-slate-500 mb-8 select-none">Ingrese sus credenciales para acceder al sistema académico.</p>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Cédula de Identidad</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    value={cedula}
                                    onChange={(e) => setCedula(e.target.value)}
                                    placeholder="V-12345678"
                                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-institutional-blue/50 focus:bg-white focus:border-institutional-blue sm:text-sm transition-all"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Contraseña</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-institutional-blue/50 focus:bg-white focus:border-institutional-blue sm:text-sm transition-all"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-institutional-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-institutional-blue transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : 'Iniciar Sesión'}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <a href="#" className="text-sm font-medium text-slate-500 hover:text-institutional-blue hover:underline transition-colors flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" /></svg>
                            ¿Olvidó su contraseña?
                        </a>
                    </div>
                </div>
            </div>

        </div>
    );
}
