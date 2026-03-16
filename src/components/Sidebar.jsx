import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    Home, UserPlus, FileText, FileSignature,
    Settings, FolderSearch, CreditCard, LogOut,
    ChevronDown, ChevronRight, X
} from 'lucide-react';
import clsx from 'clsx';

const MENU_ITEMS = [
    { name: 'Inicio', path: '/estudiante/inicio', icon: Home },
    {
        name: 'Admisión', icon: UserPlus,
        children: [
            { name: 'Actualizar Datos', path: '/estudiante/admision/actualizar-datos' },
            { name: 'Inscripción Regulares', path: '/estudiante/admision/inscripcion' },
            { name: 'Citas de Inscripción', path: '/estudiante/admision/citas' },
        ]
    },
    {
        name: 'Reportes', icon: FileText,
        children: [
            { name: 'Taquilla DACE', path: '/estudiante/reportes/taquilla' },
        ]
    },
    {
        name: 'Solicitudes', icon: FileSignature,
        children: [
            { name: 'Asignaturas Paralelo', path: '/estudiante/solicitudes/paralelo' },
            { name: 'Excesos de Créditos', path: '/estudiante/solicitudes/exceso-creditos' },
            { name: 'Apelación de Medidas', path: '/estudiante/solicitudes/apelacion' },
            { name: 'Cursos Dirigidos', path: '/estudiante/solicitudes/cursos-dirigidos' },
            { name: 'Cambio Especialidad', path: '/estudiante/solicitudes/cambio-especialidad' },
            { name: 'Carrera Simultánea', path: '/estudiante/solicitudes/carrera-simultanea' },
            { name: 'Retiros', path: '/estudiante/solicitudes/retiros' },
            { name: 'Reingreso', path: '/estudiante/solicitudes/reingreso' },
            { name: 'Anular Solicitud', path: '/estudiante/solicitudes/anular' },
            { name: 'Carnet', path: '/estudiante/solicitudes/carnet' },
            { name: 'Ver Solicitudes', path: '/estudiante/solicitudes/ver' },
            { name: 'Traslado de Núcleo', path: '/estudiante/solicitudes/traslados' },
        ]
    },
    {
        name: 'Administración', icon: Settings,
        children: [
            { name: 'Cambiar Contraseña', path: '/estudiante/administracion/cambiar-contrasena' },
        ]
    },
    {
        name: 'Consultas', icon: FolderSearch,
        children: [
            { name: 'Prosecución Académica', path: '/estudiante/consultas/prosecucion' },
        ]
    },
    {
        name: 'Caja Estudiantil', icon: CreditCard,
        children: [
            { name: 'Estado de Cuenta', path: '/estudiante/caja/estado-cuenta' },
            { name: 'Ingresar Depósito', path: '/estudiante/caja/deposito' },
            { name: 'Solicitar Documento', path: '/estudiante/caja/documento' },
        ]
    }
];

export default function Sidebar({ isOpen, onClose }) {
    const [openGroup, setOpenGroup] = useState('');

    const toggleGroup = (name) => {
        setOpenGroup(openGroup === name ? '' : name);
    };

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Container */}
            <aside className={clsx(
                "fixed top-0 left-0 z-50 h-screen w-72 bg-institutional-blue text-white shadow-2xl transition-transform duration-300 flex flex-col",
                isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            )}>
                {/* Header */}
                <div className="h-16 flex items-center justify-between px-6 bg-blue-900/50 border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-institutional-orange flex items-center justify-center font-bold text-white shadow-lg">
                            UDO
                        </div>
                        <span className="font-bold text-lg tracking-tight">SICEUDO</span>
                    </div>
                    <button className="lg:hidden p-1 hover:bg-white/10 rounded-md transition-colors" onClick={onClose}>
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
                    <ul className="space-y-1 px-3">
                        {MENU_ITEMS.map((item) => (
                            <li key={item.name}>
                                {item.children ? (
                                    <div>
                                        <button
                                            onClick={() => toggleGroup(item.name)}
                                            className={clsx(
                                                "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group",
                                                openGroup === item.name ? "bg-white/10" : "hover:bg-white/5"
                                            )}
                                        >
                                            <div className="flex items-center gap-3">
                                                <item.icon className={clsx("w-5 h-5", openGroup === item.name ? "text-institutional-orange" : "text-blue-300 group-hover:text-institutional-orange")} />
                                                <span className="font-medium text-sm">{item.name}</span>
                                            </div>
                                            {openGroup === item.name ? (
                                                <ChevronDown className="w-4 h-4 text-white/50" />
                                            ) : (
                                                <ChevronRight className="w-4 h-4 text-white/50" />
                                            )}
                                        </button>
                                        {/* Children Accordion */}
                                        <div className={clsx(
                                            "overflow-hidden transition-all duration-300",
                                            openGroup === item.name ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                                        )}>
                                            <ul className="pt-1 pb-2 pl-11 pr-2 space-y-1">
                                                {item.children.map((child) => (
                                                    <li key={child.name}>
                                                        <NavLink
                                                            to={child.path}
                                                            onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                                                            className={({ isActive }) => clsx(
                                                                "block px-3 py-2 rounded-md text-sm transition-colors",
                                                                isActive
                                                                    ? "bg-institutional-orange text-white font-medium shadow-md"
                                                                    : "text-blue-200 hover:text-white hover:bg-white/5"
                                                            )}
                                                        >
                                                            {child.name}
                                                        </NavLink>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ) : (
                                    <NavLink
                                        to={item.path}
                                        end
                                        onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                                        className={({ isActive }) => clsx(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
                                            isActive
                                                ? "bg-white/10 border-l-4 border-institutional-orange text-white"
                                                : "hover:bg-white/5 text-blue-100"
                                        )}
                                    >
                                        <item.icon className={clsx("w-5 h-5", "text-blue-300 group-hover:text-institutional-orange")} />
                                        <span className="font-medium text-sm">{item.name}</span>
                                    </NavLink>
                                )}
                            </li>
                        ))}
                    </ul>

                    <div className="px-3 mt-6 pt-6 border-t border-white/10 pb-4">
                        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-500/20 text-red-300 hover:text-red-200 transition-colors group">
                            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="font-medium text-sm">Cerrar Sesión</span>
                        </button>
                    </div>
                </nav>
            </aside>
        </>
    );
}
