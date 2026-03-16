import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Save, User, GraduationCap } from 'lucide-react';
import { toast } from 'react-toastify';

export default function ActualizarDatos() {
    const { user, updateUser } = useStore();
    const [formData, setFormData] = useState({ ...user });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await updateUser(formData);
            toast.success('Datos actualizados correctamente');
        } catch (error) {
            toast.error('Error al actualizar datos');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-slate-800">Actualizar Datos</h2>
                <p className="text-slate-500">Mantenga su información personal y de contacto actualizada.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Bloque 1: Datos Personales */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-institutional-blue/5 p-4 border-b border-slate-200 flex items-center gap-2 text-institutional-blue">
                        <User className="w-5 h-5" />
                        <h3 className="font-semibold text-lg">Datos Personales</h3>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Cédula</label>
                            <input type="text" disabled value={formData.cedula} className="w-full px-3 py-2 border-slate-200 border rounded-lg bg-slate-100 text-slate-500 cursor-not-allowed" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Nombres</label>
                            <input type="text" name="nombres" value={formData.nombres} onChange={handleChange} required className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue focus:border-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Apellidos</label>
                            <input type="text" name="apellidos" value={formData.apellidos} onChange={handleChange} required className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue focus:border-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Género</label>
                            <select name="genero" value={formData.genero} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none">
                                <option>MASCULINO</option><option>FEMENINO</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tipo Sangre</label>
                            <input type="text" name="tipoSangre" value={formData.tipoSangre} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Estado Civil</label>
                            <select name="estadoCivil" value={formData.estadoCivil} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none">
                                <option>SOLTERO</option><option>CASADO</option><option>DIVORCIADO</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Nacionalidad</label>
                            <input type="text" name="nacionalidad" value={formData.nacionalidad} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Etnia</label>
                            <select name="etnia" value={formData.etnia} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none">
                                <option>NINGUNA</option><option>WAYUU</option><option>PEMON</option><option>OTRO</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Privado de Libertad</label>
                            <select name="privadoLibertad" value={formData.privadoLibertad} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none">
                                <option>NO</option><option>SÍ</option>
                            </select>
                        </div>
                        <div className="md:col-span-2 lg:col-span-3">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Dirección de Habitación</label>
                            <textarea name="direccion" value={formData.direccion} onChange={handleChange} rows="2" className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
                            <input type="text" name="telefono" value={formData.telefono} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Celular</label>
                            <input type="text" name="celular" value={formData.celular} onChange={handleChange} required className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                    </div>
                </div>

                {/* Bloque 2: Datos Académicos */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-institutional-blue/5 p-4 border-b border-slate-200 flex items-center gap-2 text-institutional-blue">
                        <GraduationCap className="w-5 h-5" />
                        <h3 className="font-semibold text-lg">Datos Académicos (Bachillerato)</h3>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Año de Graduación</label>
                            <input type="text" name="annoGraduacion" value={formData.annoGraduacion} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">¿Becado por institución?</label>
                            <select name="becado" value={formData.becado} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none">
                                <option>NO</option><option>SÍ</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Promedio General</label>
                            <input type="number" step="0.01" name="promedioBachillerato" value={formData.promedioBachillerato} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Título Obtenido</label>
                            <input type="text" name="titulo" value={formData.titulo} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Plantel de Procedencia</label>
                            <input type="text" name="plantel" value={formData.plantel} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Nro. RUSNIES (OPSU)</label>
                            <input type="text" name="rusnies" value={formData.rusnies} onChange={handleChange} className="w-full px-3 py-2 border-slate-300 border rounded-lg focus:ring-institutional-blue outline-none" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-4 pb-12">
                    <button type="button" className="px-6 py-2.5 rounded-lg font-medium text-slate-600 hover:bg-slate-100 transition-colors">
                        Descartar
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-white bg-institutional-orange hover:bg-orange-600 transition-colors shadow-sm disabled:opacity-70"
                    >
                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-5 h-5" />}
                        {loading ? 'Guardando...' : 'Guardar Datos'}
                    </button>
                </div>
            </form>
        </div>
    );
}
