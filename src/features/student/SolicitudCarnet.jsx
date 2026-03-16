import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Upload, AlertCircle, Camera, Check } from 'lucide-react';
import { toast } from 'react-toastify';
import Modal from '../../components/Modal';

export default function SolicitudCarnet() {
    const { user } = useStore();
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected && selected.size > 1024 * 1024) {
            toast.error("El archivo excede el tamaño máximo (1MB)");
            return;
        }
        setFile(selected);
    };

    const handleConfirmSubmit = () => {
        setIsModalOpen(false);
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setFile(null);
            toast.success("Solicitud de carnet enviada a revisión.");
        }, 1500);
    };

    return (
        <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-slate-800">Solicitud de Carnet Estudiantil</h2>
                <p className="text-slate-500">Suba su fotografía cumpliendo todos los requisitos exigidos por DACE.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Panel Visor Lector */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <h3 className="font-semibold text-lg border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                        Datos del Estudiante
                    </h3>
                    <ul className="space-y-5">
                        <li>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Cédula de Identidad</span>
                            <span className="font-medium text-slate-800 text-lg">{user.cedula}</span>
                        </li>
                        <li>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Nombres y Apellidos</span>
                            <span className="font-medium text-slate-800 text-lg">{user.nombres} {user.apellidos}</span>
                        </li>
                        <li>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Especialidad</span>
                            <span className="font-medium text-slate-800">{user.especialidad}</span>
                        </li>
                        <li className="grid grid-cols-2 gap-4">
                            <div>
                                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Estatus</span>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    {user.estatus}
                                </span>
                            </div>
                            <div>
                                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Correo Electrónico</span>
                                <span className="font-medium text-slate-800">{user.email}</span>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Formulario Uploader */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-start gap-4 bg-blue-50/50 text-institutional-blue p-5 rounded-xl mb-6 text-sm border border-blue-100">
                        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-blue-500" />
                        <div className="space-y-2">
                            <strong className="block text-blue-900 border-b border-blue-100 pb-2">Requisitos Estrictos de la Fotografía:</strong>
                            <ul className="list-disc pl-4 space-y-1.5 text-blue-800">
                                <li>Solo 1 fotografía tipo carnet.</li>
                                <li>Tamaño máximo: <strong className="bg-blue-100 px-1 rounded">1MB</strong>.</li>
                                <li>Dimensiones: <strong className="bg-blue-100 px-1 rounded">180 x 240 píxeles</strong> (Relación 3:4).</li>
                                <li><strong>Fondo blanco</strong> sólido.</li>
                                <li>El rostro debe ocupar el <strong>70%</strong> de la imagen.</li>
                                <li>Sin accesorios (lentes, gorras, sombreros).</li>
                            </ul>
                            <p className="text-xs text-red-600 font-bold pt-3 uppercase tracking-wider">El incumplimiento anulará la solicitud.</p>
                        </div>
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(true); }}>
                        <div className="flex items-center justify-center w-full mb-6 relative">
                            <label className="flex flex-col items-center justify-center w-full h-56 border-2 border-slate-300 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 hover:border-institutional-blue transition-all overflow-hidden relative group">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    {file ? (
                                        <>
                                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                                <Check className="w-8 h-8" />
                                            </div>
                                            <p className="text-sm border bg-white px-3 py-1 rounded max-w-[200px] truncate text-slate-700 font-medium">{file.name}</p>
                                            <p className="text-xs text-slate-500 mt-2">Listo para enviar</p>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-16 h-16 bg-white text-slate-400 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:text-institutional-blue transition-colors">
                                                <Camera className="w-8 h-8" />
                                            </div>
                                            <p className="mb-2 text-sm text-slate-500"><span className="font-semibold text-institutional-blue">Haga clic para subir</span> o arrastre el archivo</p>
                                            <p className="text-xs text-slate-400 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">JPG, PNG (Max 1MB)</p>
                                        </>
                                    )}
                                </div>
                                <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileChange} required />
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !file}
                            className="w-full flex justify-center items-center gap-2 py-3.5 px-4 rounded-xl shadow-sm text-sm font-bold text-white bg-institutional-blue hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Upload className="w-5 h-5" />}
                            {loading ? 'Procesando archivo...' : 'Someter Solicitud'}
                        </button>
                    </form>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmSubmit}
                title="Validación de Fotografía"
                message="¿Garantiza que la fotografía cumple estrictamente con el formato exigido? Las fotos con fondo de color, accesorios o mal recortadas serán de inmediato rechazadas y le impedirán obtener su carnet por el resto del periodo."
                type="info"
                confirmText="Sí, afirmo y envío solicitud"
            />
        </div>
    );
}
