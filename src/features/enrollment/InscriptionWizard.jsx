import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { CheckCircle, Clock, FileText, AlertTriangle, Printer, ChevronRight, ChevronLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';

export default function InscriptionWizard() {
    const { user, ofertaAcademica, historial } = useStore();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [selectedSecciones, setSelectedSecciones] = useState([]);

    // Handlers
    const handleNext = () => setStep(s => Math.min(s + 1, 4));
    const handleBack = () => setStep(s => Math.max(s - 1, 1));
    const handleFinish = () => {
        toast.success("Inscripción concluida. Su carga ha sido registrada con éxito.");
        navigate('/estudiante/inicio');
    };

    const handleToggleSeccion = (asig, sec) => {
        // Verificar si ya está seleccionada esta sección exacta
        const exists = selectedSecciones.find(s => s.codigo === asig.codigo && s.seccion === sec.sec);

        if (exists) {
            // Remover
            setSelectedSecciones(prev => prev.filter(s => !(s.codigo === asig.codigo && s.seccion === sec.sec)));
            return;
        }

        // Checking if another section of the SAME subject is selected
        const hasOtherSection = selectedSecciones.find(s => s.codigo === asig.codigo);
        if (hasOtherSection) {
            toast.error(`Ya ha seleccionado otra sección de ${asig.asignatura}.`);
            return;
        }

        // Calcula exceso U.C
        const currentUC = selectedSecciones.reduce((acc, curr) => acc + curr.creditos, 0);
        if (currentUC + asig.creditos > 20) {
            toast.error(`Exceso de créditos preventivo. Al agregar ${asig.asignatura} sobrepasaría el máximo establecido por rectorado de 20 U/C.`);
            return;
        }

        // Checking Schedule Clash 
        const hasClash = selectedSecciones.find(s => s.horario.includes(sec.horario) || sec.horario.includes(s.horario));
        if (hasClash) {
            toast.error(`Choque de horario detectado con la asignatura ${hasClash.asignatura} (${hasClash.horario}). Es obligatorio limpiar la colisión.`);
            return;
        }

        setSelectedSecciones(prev => [...prev, {
            id: asig.id,
            codigo: asig.codigo,
            asignatura: asig.asignatura,
            creditos: asig.creditos,
            seccion: sec.sec,
            horario: sec.horario
        }]);
    };

    const totalCreditos = selectedSecciones.reduce((acc, curr) => acc + curr.creditos, 0);

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="border-b border-slate-200 pb-4">
                <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Proceso de Inscripción</h2>
                <p className="text-slate-500">Semestre Académico Vigente 2026-I</p>
            </div>

            {/* Stepper Header Oculto Visualmente en xs */}
            <div className="hidden sm:flex items-center justify-between mb-8 relative">
                <div className="absolute left-0 right-0 top-5 h-0.5 bg-slate-200 -z-0" />
                {[
                    { num: 1, label: 'Confirmación' },
                    { num: 2, label: 'Selección' },
                    { num: 3, label: 'Comprobante' },
                    { num: 4, label: 'Finalizar' }
                ].map((s, i) => (
                    <div key={s.num} className="flex flex-col items-center relative z-10 w-24">
                        <div className={clsx(
                            "w-11 h-11 rounded-full flex items-center justify-center font-black text-lg transition-all transform",
                            step > s.num ? "bg-institutional-blue text-white border-none shadow-md" :
                                step === s.num ? "bg-institutional-orange text-white border-none shadow-lg scale-110 ring-4 ring-orange-100" :
                                    "bg-white text-slate-300 border-2 border-slate-200"
                        )}>
                            {step > s.num ? <CheckCircle className="w-6 h-6" /> : s.num}
                        </div>
                        <span className={clsx("mt-3 text-xs font-bold uppercase tracking-wider text-center",
                            step === s.num ? "text-institutional-orange" :
                                step > s.num ? "text-institutional-blue" : "text-slate-400"
                        )}>
                            {s.label}
                        </span>
                    </div>
                ))}
            </div>

            {/* Step Components Container */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10 min-h-[500px] flex flex-col justify-center overflow-hidden relative">

                {/* PASO 1 */}
                {step === 1 && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-500 max-w-2xl mx-auto text-center space-y-8">
                        <div className="w-28 h-28 bg-blue-50/50 text-institutional-blue rounded-full flex items-center justify-center mx-auto shadow-inner border border-blue-50">
                            <Clock className="w-14 h-14" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-slate-800 tracking-tight mb-3">Cita de Inscripción Validada</h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Estimado bachiller <strong className="text-institutional-blue mx-1">{user.nombres}</strong>, su cita estructurada para inscripción se encuentra visible y activa en el sistema administrativo central.
                            </p>
                        </div>

                        <div className="bg-orange-50 border border-orange-200 p-5 rounded-2xl text-left flex gap-4 text-orange-800">
                            <AlertTriangle className="w-7 h-7 shrink-0 text-orange-500 mt-1" />
                            <div className="space-y-1">
                                <p className="font-bold text-base">Términos del Portal Académico</p>
                                <p className="text-sm leading-relaxed">Las asignaturas ofrecidas están garantizadas según cupo restante sin sobrepaso y asumiendo el cumplimiento estricto del régimen orgánico de prelaciones según su Pensum de Estudios actual. Se bloquearán excesos automáticos que rebasen las 20 Unidades de Crédito por Semestre.</p>
                            </div>
                        </div>
                        <button onClick={handleNext} className="w-full sm:w-auto px-10 py-4 bg-institutional-blue text-white rounded-xl font-black text-lg hover:bg-blue-400 transition-all shadow-md hover:shadow-xl inline-flex items-center justify-center gap-2 group">
                            Iniciar Selección de Asignaturas <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}

                {/* PASO 2 */}
                {step === 2 && (
                    <div className="animate-in fade-in zoom-in-95 duration-500 space-y-8 h-full flex flex-col">
                        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-end border-b border-slate-100 pb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-800">Oferta Académica Vigente</h3>
                                <p className="text-slate-500">Agregue o retire secciones garantizando inexistencia de colisión.</p>
                            </div>
                            <div className={clsx("px-5 py-2.5 rounded-xl font-black text-lg border-2 shadow-sm transition-colors", totalCreditos > 18 ? "bg-red-50 text-red-600 border-red-200" : "bg-blue-50 text-institutional-blue border-blue-200")}>
                                U.C. Requeridos: {totalCreditos} / 20
                            </div>
                        </div>

                        <div className="grid gap-5 flex-1 content-start">
                            {ofertaAcademica.map(asig => {
                                const isSelected = selectedSecciones.some(s => s.codigo === asig.codigo);
                                return (
                                    <div key={asig.id} className={clsx("border-2 rounded-2xl p-6 transition-all", isSelected ? "border-institutional-blue bg-blue-50/20 shadow-md" : "border-slate-200 bg-white hover:border-slate-300")}>
                                        <div className="flex flex-col md:flex-row justify-between mb-5">
                                            <div>
                                                <span className="text-xs font-mono font-bold text-slate-400 tracking-wider block bg-slate-100 px-2 py-0.5 w-max rounded mb-1">{asig.codigo} • {asig.creditos} U.C.</span>
                                                <h4 className="font-bold text-xl text-slate-800">{asig.asignatura}</h4>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {asig.secciones.map(sec => {
                                                const sectionKey = `${asig.codigo}-${sec.sec}`;
                                                const isChecked = selectedSecciones.some(s => s.codigo === asig.codigo && s.seccion === sec.sec);
                                                const isFull = sec.cupos === 0;

                                                return (
                                                    <button
                                                        key={sectionKey}
                                                        type="button"
                                                        disabled={isFull && !isChecked}
                                                        onClick={() => handleToggleSeccion(asig, sec)}
                                                        className={clsx(
                                                            "text-left p-4 rounded-xl border-2 flex flex-col transition-all outline-none group",
                                                            isChecked ? "border-institutional-blue bg-institutional-blue text-white shadow-lg" :
                                                                isFull ? "border-red-100 bg-red-50/50 opacity-60 cursor-not-allowed" :
                                                                    "border-slate-200 hover:border-institutional-blue/50 hover:bg-slate-50 hover:shadow-sm"
                                                        )}
                                                    >
                                                        <div className="flex justify-between w-full mb-2">
                                                            <span className={clsx("font-bold text-lg", isChecked ? "text-white" : "text-slate-800")}>Sección {sec.sec}</span>
                                                            <span className={clsx("text-[11px] font-black uppercase tracking-wider px-2 py-1 rounded-md", isChecked ? "bg-white text-institutional-blue" : isFull ? "bg-red-200 text-red-800" : "bg-green-100 text-green-700")}>
                                                                {isFull ? 'Agotado' : `${sec.cupos} Cupos`}
                                                            </span>
                                                        </div>
                                                        <span className={clsx("text-xs flex items-center gap-1.5 font-medium", isChecked ? "text-blue-100" : "text-slate-500")}>
                                                            <Clock className="w-3.5 h-3.5" /> {sec.horario}
                                                        </span>
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="flex flex-col-reverse sm:flex-row justify-between pt-6 mt-auto gap-4">
                            <button onClick={handleBack} className="w-full sm:w-auto px-6 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors flex justify-center items-center gap-2">
                                <ChevronLeft className="w-6 h-6" /> Cancelar / Atrás
                            </button>
                            <button
                                onClick={handleNext}
                                disabled={selectedSecciones.length === 0}
                                className="w-full sm:w-auto px-8 py-3 bg-institutional-orange text-white font-black text-lg rounded-xl transition-all hover:bg-orange-600 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                            >
                                Revisar Planilla <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                )}

                {/* PASO 3 */}
                {step === 3 && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-6 max-w-4xl mx-auto w-full">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-8 gap-4">
                            <div>
                                <h3 className="font-bold text-slate-800 text-lg">Previsualización de Documento de Control</h3>
                                <p className="text-sm text-slate-500">Audite la precisión de este documento temporal equivalente a imprimir.</p>
                            </div>
                            <button className="flex items-center justify-center gap-2 bg-white border border-slate-300 px-5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 shadow-sm w-full sm:w-auto">
                                <Printer className="w-5 h-5" /> Generar PDF Impreso
                            </button>
                        </div>

                        {/* FAKE COMPROBANTE PDF VISTA O FORMATO PLANILLA */}
                        <div className="border border-slate-400 p-8 sm:p-12 bg-[#fafafa] shadow-inner font-serif relative min-h-[500px] overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
                                <div className="text-[14rem] font-black rotate-[-35deg] tracking-tighter">UDO</div>
                            </div>

                            <div className="text-center mb-10 border-b-2 border-slate-800 pb-6 relative z-10">
                                <h2 className="text-2xl font-black uppercase tracking-widest text-slate-900">Universidad de Oriente</h2>
                                <h3 className="text-sm uppercase tracking-widest text-slate-600 mt-1">Coordinación General de Admisión y Control de Estudios</h3>
                                <h4 className="text-lg font-black mt-4 underline decoration-slate-400 underline-offset-4">CONSTANCIA DE INSCRIPCIÓN DE ASIGNATURAS</h4>
                                <div className="mt-4 inline-block bg-slate-100 px-4 py-1.5 border border-slate-300 rounded font-mono text-sm shadow-sm">
                                    Nro. ID: <strong>923184570</strong> • Semestre: <strong>2026-I</strong>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 text-sm mb-10 relative z-10 bg-white p-6 border border-slate-200">
                                <p><strong className="text-slate-500 mr-2 text-xs uppercase tracking-wider">C.I:</strong> {user.cedula}</p>
                                <p><strong className="text-slate-500 mr-2 text-xs uppercase tracking-wider">ESTUDIANTE:</strong> {user.nombres} {user.apellidos}</p>
                                <p className="sm:col-span-2"><strong className="text-slate-500 mr-2 text-xs uppercase tracking-wider">ESPECIALIDAD PERFIL:</strong> {user.especialidad}</p>
                            </div>

                            <div className="relative z-10 overflow-x-auto">
                                <table className="w-full text-sm border-collapse border-2 border-slate-800 mb-8">
                                    <thead>
                                        <tr className="bg-slate-200">
                                            <th className="border border-slate-800 p-3 text-left font-bold uppercase text-xs tracking-wider">Código</th>
                                            <th className="border border-slate-800 p-3 text-left font-bold uppercase text-xs tracking-wider">Asignatura</th>
                                            <th className="border border-slate-800 p-3 text-center font-bold uppercase text-xs tracking-wider">Sec</th>
                                            <th className="border border-slate-800 p-3 text-center font-bold uppercase text-xs tracking-wider">U.C</th>
                                            <th className="border border-slate-800 p-3 text-left font-bold uppercase text-xs tracking-wider">Horario Aprobado</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white">
                                        {selectedSecciones.map(s => (
                                            <tr key={s.codigo}>
                                                <td className="border border-slate-800 p-3 font-mono font-medium">{s.codigo}</td>
                                                <td className="border border-slate-800 p-3 font-bold">{s.asignatura}</td>
                                                <td className="border border-slate-800 p-3 text-center font-mono">{s.seccion}</td>
                                                <td className="border border-slate-800 p-3 text-center">{s.creditos}</td>
                                                <td className="border border-slate-800 p-3 text-xs tracking-tight text-slate-700">{s.horario}</td>
                                            </tr>
                                        ))}
                                        <tr className="bg-slate-100">
                                            <td colSpan="3" className="border border-slate-800 p-3 text-right font-black uppercase text-xs">Sumatoria de Créditos:</td>
                                            <td className="border border-slate-800 p-3 text-center font-black text-lg">{totalCreditos}</td>
                                            <td className="border border-slate-800 p-3"></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="text-xs text-justify italic mt-12 text-slate-500 max-w-2xl mx-auto relative z-10 leading-relaxed mb-6">
                                "Constancia electrónica emitida libre de firmas y sellos, validada por los mecanismos criptográficos del servidor del sistema central DACE SICEUDO.
                                El estudiante asume la responsabilidad total y penal por la veracidad de la carga acá expresada según estipulan los reglamentos internos de la universidad."
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-between pt-8 gap-4">
                            <button onClick={handleBack} className="w-full sm:w-auto px-6 py-3.5 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors flex justify-center items-center gap-2">
                                <ChevronLeft className="w-5 h-5" /> Volver a Modificar
                            </button>
                            <button onClick={handleNext} className="w-full sm:w-auto px-10 py-3.5 bg-institutional-blue text-white font-black text-lg rounded-xl transition-all shadow-md hover:bg-blue-400 hover:shadow-xl flex items-center justify-center gap-3">
                                Inscribirme Oficialmente <CheckCircle className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                )}

                {/* PASO 4 */}
                {step === 4 && (
                    <div className="animate-in fade-in zoom-in-110 duration-700 max-w-2xl mx-auto text-center py-16 space-y-8 flex flex-col justify-center h-full">
                        <div className="w-32 h-32 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-inner border-[6px] border-white ring-1 ring-green-100">
                            <CheckCircle className="w-20 h-20" />
                        </div>
                        <div>
                            <h3 className="text-4xl font-black text-slate-800 mb-3 tracking-tight">¡Proceso Exitoso!</h3>
                            <p className="text-slate-600 text-xl leading-relaxed">
                                Usted acaba de asegurar los cupos temporalmente de las asignaturas. El sistema procesará el servidor en la franja nocturna de su expediente.
                            </p>
                        </div>

                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mt-4 mx-auto max-w-md shadow-sm">
                            <p className="text-slate-500 text-sm italic">
                                Se ha despachado una copia firmada en token hacia su bandeja de entrada (<strong>{user.email}</strong>). Consulte la guía institucional ante la duda.
                            </p>
                        </div>

                        <button onClick={handleFinish} className="w-full sm:w-max mx-auto px-12 py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-black hover:ring-4 hover:ring-slate-300 transition-all shadow-xl mt-6">
                            Culminar y Retornar al Perfil
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}
