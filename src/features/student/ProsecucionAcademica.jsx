import React from 'react';
import { useStore } from '../../store/useStore';
import { Table, Thead, Tbody, Tr, Th, Td } from '../../components/Table';
import { User, CalendarClock, BookOpen, BarChart3, FileSignature, AlertOctagon } from 'lucide-react';

export default function ProsecucionAcademica() {
    const { user, historial } = useStore();

    // Cálculo para Promedio General Matemático
    const inscritos = historial.asignaturas.reduce((acc, curr) => acc + curr.inscritos, 0);
    const cursados = historial.asignaturas.reduce((acc, curr) => acc + curr.cursados, 0);
    const aprobados = historial.asignaturas.reduce((acc, curr) => acc + curr.aprobados, 0);
    const retirados = historial.asignaturas.reduce((acc, curr) => acc + curr.retirados, 0);

    const sumNotas = historial.asignaturas.reduce((acc, curr) => acc + curr.nota, 0);
    const promedioGeneral = historial.asignaturas.length > 0 ? (sumNotas / historial.asignaturas.length).toFixed(2) : '0.00';

    return (
        <div className="space-y-8 max-w-6xl mx-auto pb-12">
            <div className="border-b border-slate-200 pb-4">
                <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Prosecución Académica</h2>
                <p className="text-slate-500">Consulta de récord académico y estatus universitario detallado.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 1. Datos Académicos Generales */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7">
                    <div className="flex items-center gap-3 mb-5 text-institutional-blue border-b border-slate-100 pb-3">
                        <User className="w-6 h-6" />
                        <h3 className="font-bold text-lg">1. Datos Académicos Generales</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm">
                        <div className="col-span-2">
                            <span className="block text-slate-400 font-semibold uppercase text-xs tracking-wider mb-1">Especialidad</span>
                            <span className="font-bold text-slate-800 text-base">{user.especialidad}</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 font-semibold uppercase text-xs tracking-wider mb-1">Estatus actual</span>
                            <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-green-100 text-green-800 border border-green-200">{user.estatus}</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 font-semibold uppercase text-xs tracking-wider mb-1">Periodo Ingreso</span>
                            <span className="font-medium text-slate-800">{user.ingreso}</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 font-semibold uppercase text-xs tracking-wider mb-1">Modalidad</span>
                            <span className="font-medium text-slate-800">{user.modalidad}</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 font-semibold uppercase text-xs tracking-wider mb-1">Clasificación</span>
                            <span className="font-medium text-slate-800 px-2 py-0.5 bg-slate-100 rounded text-xs">{user.clasificacion}</span>
                        </div>
                    </div>
                </div>

                {/* 2. Cita de Inscripción */}
                <div className="bg-gradient-to-br from-institutional-blue to-blue-900 rounded-2xl shadow-lg border border-blue-800 p-7 text-white relative overflow-hidden group">
                    <div className="absolute -right-6 top-1/2 -translate-y-1/2 opacity-10 group-hover:scale-110 transition-transform duration-700">
                        <CalendarClock className="w-56 h-56" />
                    </div>
                    <div className="flex items-center gap-3 mb-6 relative z-10 text-blue-100 border-b border-blue-800/50 pb-3">
                        <CalendarClock className="w-6 h-6" />
                        <h3 className="font-bold text-lg text-white">2. Próxima Cita de Inscripción</h3>
                    </div>
                    <div className="relative z-10 flex flex-col sm:flex-row gap-6 mx-auto h-[60%] justify-center mt-2 pb-4 pt-2">
                        <div className="text-center bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 w-full shadow-inner flex flex-col justify-center">
                            <span className="block text-blue-200 text-xs uppercase tracking-widest font-bold mb-2">Día Asignado</span>
                            <span className="text-3xl font-black tracking-tight">{user.citaInscripcion.fecha}</span>
                        </div>
                        <div className="text-center bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 w-full shadow-inner flex flex-col justify-center">
                            <span className="block text-blue-200 text-xs uppercase tracking-widest font-bold mb-2">Hora Exacta</span>
                            <span className="text-3xl font-black tracking-tight">{user.citaInscripcion.hora}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Resumen Académico */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7 overflow-hidden">
                <div className="flex items-center gap-3 mb-6 text-institutional-blue border-b border-slate-100 pb-3">
                    <BarChart3 className="w-6 h-6" />
                    <h3 className="font-bold text-lg">3. Resumen Académico General</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-8">
                    <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-center hover:bg-slate-100 transition-colors">
                        <span className="block text-4xl font-black text-institutional-blue mb-1">{inscritos}</span>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Inscritos</span>
                    </div>
                    <div className="bg-orange-50/50 border border-orange-100 p-5 rounded-2xl text-center hover:bg-orange-50 transition-colors">
                        <span className="block text-4xl font-black text-institutional-orange mb-1">{cursados}</span>
                        <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Cursados</span>
                    </div>
                    <div className="bg-green-50/50 border border-green-100 p-5 rounded-2xl text-center hover:bg-green-50 transition-colors">
                        <span className="block text-4xl font-black text-green-600 mb-1">{aprobados}</span>
                        <span className="text-xs font-bold text-green-700 uppercase tracking-widest">Aprobados</span>
                    </div>
                    <div className="bg-red-50/50 border border-red-100 p-5 rounded-2xl text-center hover:bg-red-50 transition-colors">
                        <span className="block text-4xl font-black text-red-500 mb-1">{retirados}</span>
                        <span className="text-xs font-bold text-red-600 uppercase tracking-widest">Retirados</span>
                    </div>
                </div>
                <div className="bg-gradient-to-r from-institutional-blue/5 to-white border border-institutional-blue/20 p-6 rounded-2xl flex items-center justify-between shadow-inner">
                    <div>
                        <h4 className="font-black text-institutional-blue text-xl mb-1">Promedio General de Notas</h4>
                        <p className="text-sm text-slate-500 font-medium">Calculado matemáticamente equivalente a las normativas de récord de cursadas.</p>
                    </div>
                    <div className="text-5xl font-black text-institutional-blue tracking-tighter bg-white px-6 py-3 rounded-2xl shadow-sm border border-blue-100">
                        {promedioGeneral}
                    </div>
                </div>
            </div>

            {/* 3. Semestre Actual */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7">
                <div className="flex items-center gap-3 mb-5 text-institutional-blue">
                    <BookOpen className="w-6 h-6" />
                    <h3 className="font-bold text-lg">4. Carga Académica Semestre Actual</h3>
                </div>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>Código</Th>
                            <Th>Asignatura</Th>
                            <Th>Sec.</Th>
                            <Th>Repetidas</Th>
                            <Th>Retiradas</Th>
                            <Th>Estatus</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {historial.semestreActual.map((asig, i) => (
                            <Tr key={i}>
                                <Td className="font-mono text-slate-500 font-medium tracking-wide">{asig.codigo}</Td>
                                <Td className="font-bold text-slate-800">{asig.asignatura}</Td>
                                <Td className="font-semibold text-center">{asig.seccion}</Td>
                                <Td className="text-center">{asig.repetidas}</Td>
                                <Td className="text-center">{asig.retiradas}</Td>
                                <Td>
                                    <span className="inline-flex px-3 py-1 rounded-md bg-blue-50 border border-blue-100 text-institutional-blue text-xs font-bold uppercase tracking-wider">
                                        {asig.estatus}
                                    </span>
                                </Td>
                            </Tr>
                        ))}
                        {Object.keys(historial.semestreActual).length === 0 && (
                            <Tr><Td colSpan="6" className="text-center py-8 text-slate-500 font-medium">No hay asignaturas inscritas.</Td></Tr>
                        )}
                    </Tbody>
                </Table>
            </div>

            {/* 5. Solicitudes */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7">
                <div className="flex items-center gap-3 mb-5 text-institutional-blue">
                    <FileSignature className="w-6 h-6" />
                    <h3 className="font-bold text-lg">5. Historial de Solicitudes</h3>
                </div>
                <Table>
                    <Thead>
                        <Tr>
                            <Th>ID Tramite</Th>
                            <Th>Tipo de Solicitud</Th>
                            <Th>Fecha</Th>
                            <Th>Aprobación</Th>
                            <Th>Oficio Nro.</Th>
                            <Th>Estatus</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {historial.solicitudes.map((sol, i) => (
                            <Tr key={i}>
                                <Td className="font-mono text-[13px] font-medium text-slate-400">{sol.id}</Td>
                                <Td className="font-bold text-slate-800">{sol.tipo}</Td>
                                <Td className="text-slate-500">{sol.fecha}</Td>
                                <Td className="font-semibold">{sol.aprobacion}</Td>
                                <Td className="font-mono text-slate-600">{sol.oficio}</Td>
                                <Td>
                                    <span className={`inline-flex px-3 py-1 rounded-md border text-xs font-bold uppercase tracking-wide ${sol.estatus === 'PROCESADA' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-orange-50 border-orange-200 text-orange-700'}`}>
                                        {sol.estatus}
                                    </span>
                                </Td>
                            </Tr>
                        ))}
                        {historial.solicitudes.length === 0 && (
                            <Tr><Td colSpan="6" className="text-center py-8 text-slate-500 font-medium">No tiene solicitudes recientes.</Td></Tr>
                        )}
                    </Tbody>
                </Table>
            </div>

            {/* 6. Medidas Académicas */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7">
                <div className="flex items-center gap-3 mb-5 text-red-600">
                    <AlertOctagon className="w-6 h-6" />
                    <h3 className="font-bold text-lg">6. Medidas Disciplinarias o Académicas</h3>
                </div>
                <Table>
                    <Thead>
                        <Tr>
                            <Th className="text-red-700">Tipo de Medida</Th>
                            <Th className="text-red-700">Especialidad</Th>
                            <Th className="text-red-700">Asignatura Involucrada</Th>
                            <Th className="text-red-700 text-center">Veces</Th>
                            <Th className="text-red-700">Periodo</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {historial.medidasAcademicas.map((medida, i) => (
                            <Tr key={i} className="hover:bg-red-50/50">
                                <Td className="font-bold text-slate-800">{medida.tipo}</Td>
                                <Td className="text-slate-600">{medida.especialidad}</Td>
                                <Td className="font-medium">{medida.asignatura}</Td>
                                <Td className="text-center font-black text-red-600 text-base">{medida.veces}</Td>
                                <Td className="text-slate-500 font-mono text-[13px]">{medida.periodo}</Td>
                            </Tr>
                        ))}
                        {historial.medidasAcademicas.length === 0 && (
                            <Tr><Td colSpan="5" className="text-center py-8 text-slate-400 font-medium">Su récord no presenta incidencias administrativas ni medidas académicas.</Td></Tr>
                        )}
                    </Tbody>
                </Table>
            </div>
        </div>
    );
}
