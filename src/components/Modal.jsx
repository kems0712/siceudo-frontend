import React from 'react';
import { AlertTriangle, Info, X } from 'lucide-react';
import clsx from 'clsx';

export default function Modal({ isOpen, onClose, onConfirm, title, message, type = 'danger', confirmText = 'Confirmar', cancelText = 'Cancelar' }) {
    if (!isOpen) return null;

    const isDanger = type === 'danger';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100">
                <div className={clsx("p-4 border-b flex items-center justify-between", isDanger ? "bg-red-50 text-red-900 border-red-100" : "bg-blue-50 text-blue-900 border-blue-100")}>
                    <div className="flex items-center gap-2">
                        {isDanger ? <AlertTriangle className="h-5 w-5 text-red-600" /> : <Info className="h-5 w-5 text-blue-600" />}
                        <h3 className="font-semibold text-lg">{title}</h3>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-black/5 rounded-full transition-colors">
                        <X className="h-5 w-5 opacity-70" />
                    </button>
                </div>
                <div className="p-6">
                    <p className="text-slate-600 font-medium leading-relaxed">{message}</p>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition-colors">
                        {cancelText}
                    </button>
                    <button onClick={onConfirm} className={clsx("px-5 py-2.5 text-sm font-medium text-white rounded-lg transition-colors shadow-sm", isDanger ? "bg-red-600 hover:bg-red-700" : "bg-institutional-blue hover:bg-blue-900")}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
