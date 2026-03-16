import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { CreditCard, AlertCircle, Save, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import clsx from 'clsx';

export default function IngresarDeposito() {
    const { pagarDeposito } = useStore();
    const [banco, setBanco] = useState('MERCANTIL');
    const [referencia, setReferencia] = useState('');
    const [fecha, setFecha] = useState('');
    const [monto, setMonto] = useState('');
    const [usoMercantilEnLinea, setUsoMercantilEnLinea] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleReferenciaChange = (e) => {
        // Solo acepta hasta 8 dígitos numéricos, limpia cualquier otro caracter
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 8) val = val.slice(0, 8);
        setReferencia(val);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (referencia.length < 4) {
            toast.error('La referencia debe tener al menos 4 dígitos');
            return;
        }
        // Previene ceros a la izquierda
        if (referencia.startsWith('0')) {
            toast.error('La referencia no debe contener ceros a la izquierda');
            return;
        }
        if (banco === 'MERCANTIL' && !usoMercantilEnLinea) {
            toast.error('Debe confirmar si utilizó Mercantil en Línea');
            return;
        }

        setLoading(true);
        try {
            await pagarDeposito({ banco, referencia, fecha, monto });
            toast.success('Depósito registrado y sujeto a validación');
            setSuccess(true);
        } catch (error) {
            toast.error('Error al registrar pago');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center max-w-2xl mx-auto mt-12 animate-in fade-in zoom-in duration-300">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-3">Pago Registrado Exitosamente</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
                    El comprobante de depósito N° <span className="font-bold font-mono bg-slate-100 px-2 py-1 rounded">{referencia}</span>
                    ha sido enviado a caja para su verificación administrativa. Pronto verá reflejado el saldo.
                </p>
                <button
                    onClick={() => { setSuccess(false); setReferencia(''); setMonto(''); setUsoMercantilEnLinea(false); }}
                    className="px-8 py-3 bg-institutional-blue text-white rounded-xl font-bold hover:bg-blue-800 transition-all shadow-md hover:shadow-lg"
                >
                    Registrar Otro Pago
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-slate-800">Ingresar Depósito Bancario</h2>
                <p className="text-slate-500">Registre los pagos realizados para su posterior validación en caja.</p>
            </div>

            <div className="bg-orange-50 border border-orange-200 p-5 rounded-xl flex gap-4 text-orange-800 shadow-sm mb-6">
                <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">
                    <strong>Requisito Indispensable:</strong> Ud. puede registrar su pago solo si depositó antes del viernes de la semana en curso. Los depósitos de fines de semana deben registrarse en el sistema a partir del lunes siguiente.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-institutional-blue/5 p-5 border-b border-slate-200 flex items-center gap-3 text-institutional-blue">
                    <CreditCard className="w-6 h-6" />
                    <h3 className="font-semibold text-lg">Datos del Comprobante</h3>
                </div>

                <div className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Banco Receptor</label>
                            <select
                                value={banco}
                                onChange={(e) => setBanco(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-institutional-blue/50 focus:border-institutional-blue outline-none transition-all cursor-pointer bg-slate-50 hover:bg-white"
                            >
                                <option value="MERCANTIL">Banco Mercantil</option>
                                <option value="VENEZUELA">Banco de Venezuela</option>
                                <option value="BANESCO">Banesco Banco Universal</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2 flex justify-between">
                                <span>Nro. de Referencia</span>
                                <span className="text-xs text-slate-400 font-normal">Máx 8 números</span>
                            </label>
                            <input
                                type="text"
                                required
                                value={referencia}
                                onChange={handleReferenciaChange}
                                placeholder="Últimos 8 dígitos (Ej: 12345678)"
                                className={clsx(
                                    "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all font-mono tracking-wider text-lg",
                                    referencia.startsWith('0')
                                        ? "border-red-400 focus:ring-red-200 focus:border-red-500 bg-red-50 text-red-700"
                                        : "border-slate-300 focus:ring-institutional-blue/50 focus:border-institutional-blue bg-white"
                                )}
                            />
                            {referencia.startsWith('0') && (
                                <p className="text-[13px] text-red-600 mt-2 font-semibold">
                                    Error: Omita los ceros a la izquierda del comprobante.
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Fecha de Depósito</label>
                            <input
                                type="date"
                                required
                                value={fecha}
                                onChange={(e) => setFecha(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-institutional-blue/50 focus:border-institutional-blue outline-none transition-all cursor-text bg-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Monto Depositado (Bs.)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3.5 text-slate-400 font-medium">Bs.</span>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    value={monto}
                                    onChange={(e) => setMonto(e.target.value)}
                                    placeholder="0.00"
                                    className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-institutional-blue/50 focus:border-institutional-blue outline-none transition-all font-mono text-lg bg-white"
                                />
                            </div>
                        </div>
                    </div>

                    {banco === 'MERCANTIL' && (
                        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 animate-in fade-in slide-in-from-top-2">
                            <label className="flex items-start gap-4 cursor-pointer group">
                                <div className="pt-1">
                                    <input
                                        type="checkbox"
                                        required
                                        checked={usoMercantilEnLinea}
                                        onChange={(e) => setUsoMercantilEnLinea(e.target.checked)}
                                        className="w-5 h-5 text-institutional-blue rounded border-slate-300 focus:ring-institutional-blue cursor-pointer"
                                    />
                                </div>
                                <div>
                                    <span className="block text-sm font-bold text-slate-800 mb-1 group-hover:text-institutional-blue transition-colors">Declaración Jurada</span>
                                    <span className="block text-sm text-slate-600 select-none leading-relaxed">
                                        Declaro bajo juramento que este pago se realizó a través del portal "Mercantil en Línea" de forma electrónica y NO mediante taquilla física o telecajero.
                                    </span>
                                </div>
                            </label>
                        </div>
                    )}
                </div>

                <div className="bg-slate-50 border-t border-slate-200 p-5 flex justify-end">
                    <button
                        type="submit"
                        disabled={loading || referencia.startsWith('0') || referencia.length === 0}
                        className="flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-3.5 rounded-xl font-bold text-white bg-institutional-blue hover:bg-blue-800 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-5 h-5" />}
                        {loading ? 'Sometiendo...' : 'Procesar Depósito'}
                    </button>
                </div>

            </form>
        </div>
    );
}
