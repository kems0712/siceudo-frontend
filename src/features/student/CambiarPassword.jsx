import React, { useState, useEffect } from 'react';
import { ShieldCheck, KeyRound } from 'lucide-react';
import { toast } from 'react-toastify';
import { useStore } from '../../store/useStore';

export default function CambiarPassword() {
    const { user, historial } = useStore();
    const [actual, setActual] = useState('');
    const [nueva, setNueva] = useState('');
    const [repetir, setRepetir] = useState('');
    const [preguntas, setPreguntas] = useState([]);
    const [respuestas, setRespuestas] = useState(['', '', '']);
    const [loading, setLoading] = useState(false);

    // Generate dynamic security questions based on mock
    useEffect(() => {
        setPreguntas([
            { id: 1, label: `¿Tu año de ingreso registrado en sistema fue ${user.ingreso.split('-')[0]}?`, correctAnswer: 'SI', options: ['SI', 'NO'] },
            { id: 2, label: `¿En qué estado de Venezuela resides actualmente según sus datos principales?`, correctAnswer: user.estado, options: ['ANZOATEGUI', 'SUCRE', 'MONAGAS', 'BOLIVAR', 'NUEVA ESPARTA', 'CARACAS'] },
            { id: 3, label: `¿Cuántas asignaturas se encuentra cursando en el semestre actual?`, correctAnswer: String(historial.semestreActual.length), options: ['1', '2', '3', '4', '5', '6'] }
        ]);
    }, [user, historial]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (nueva.length <= 6) {
            toast.error('La nueva contraseña debe ser mayor a 6 caracteres de longitud.');
            return;
        }
        if (nueva !== repetir) {
            toast.error('Las contraseñas no coinciden, verifique de nuevo.');
            return;
        }

        // Validate answers (case insensitive, strict matching)
        if (
            respuestas[0].toUpperCase() !== preguntas[0].correctAnswer ||
            respuestas[1].toUpperCase() !== preguntas[1].correctAnswer ||
            respuestas[2] !== preguntas[2].correctAnswer
        ) {
            toast.error('Las respuestas a las preguntas de seguridad son incorrectas o no coinciden con su récord personal.');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setActual(''); setNueva(''); setRepetir(''); setRespuestas(['', '', '']);
            toast.success('Contraseña actualizada de forma segura y satisfactoria.');
        }, 2000);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-slate-800">Cambio de Contraseña</h2>
                <p className="text-slate-500">Actualice sus credenciales de acceso periódicamente por seguridad.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-institutional-blue/5 p-5 border-b border-slate-200 flex items-center gap-3 text-institutional-blue">
                    <KeyRound className="w-6 h-6" />
                    <h3 className="font-semibold text-lg">Definir Nueva Clave</h3>
                </div>

                <div className="p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Contraseña Actual en uso</label>
                        <input
                            type="password"
                            required
                            value={actual}
                            onChange={(e) => setActual(e.target.value)}
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-institutional-blue/50 outline-none transition-all placeholder:text-slate-300 bg-slate-50 focus:bg-white"
                            placeholder="••••••••"
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-blue-50/30 p-4 rounded-xl border border-blue-50">
                        <div>
                            <label className="block text-sm font-semibold text-slate-800 mb-2">Nueva Contraseña</label>
                            <input
                                type="password"
                                required
                                value={nueva}
                                onChange={(e) => setNueva(e.target.value)}
                                placeholder="Mayor a 6 caracteres"
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-institutional-blue/50 outline-none transition-all bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-800 mb-2">Repetir Nueva Clave</label>
                            <input
                                type="password"
                                required
                                value={repetir}
                                onChange={(e) => setRepetir(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-institutional-blue/50 outline-none transition-all bg-white"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 p-8 border-t border-slate-200">
                    <div className="flex items-center gap-3 mb-5 text-slate-800">
                        <ShieldCheck className="w-6 h-6 text-green-600" />
                        <h4 className="font-bold text-lg">Validación de Identidad Interactiva</h4>
                    </div>
                    <p className="text-sm text-slate-600 mb-6 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        Para autorizar el cambio, debe responder exactamente y sin errores a las siguientes 3 preguntas automáticas de seguridad que el sistema generó basándose en su récord académico.
                    </p>

                    <div className="space-y-5 flex flex-col items-stretch">
                        {preguntas.map((q, idx) => (
                            <div key={q.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-1 h-full bg-institutional-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                                <label className="block text-sm font-bold text-slate-800 mb-3">{q.label}</label>
                                <select
                                    required
                                    value={respuestas[idx]}
                                    onChange={(e) => {
                                        const newArr = [...respuestas];
                                        newArr[idx] = e.target.value;
                                        setRespuestas(newArr);
                                    }}
                                    className="w-full border-slate-300 rounded-lg px-4 py-3 text-sm focus:ring-institutional-blue focus:border-institutional-blue outline-none cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors"
                                >
                                    <option value="" disabled>Seleccione una respuesta...</option>
                                    {q.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-5 border-t border-slate-200 flex justify-end bg-white">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full sm:w-auto items-center justify-center gap-2 px-10 py-3.5 rounded-xl font-bold text-white bg-institutional-blue hover:bg-blue-800 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <KeyRound className="w-5 h-5" />}
                        {loading ? 'Validando Identidad...' : 'Confirmar Cambio de Clave'}
                    </button>
                </div>
            </form>
        </div>
    );
}
