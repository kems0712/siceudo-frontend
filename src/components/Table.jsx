import React from 'react';
import clsx from 'clsx';

export function Table({ children, className }) {
    return (
        <div className={clsx("w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white", className)}>
            <table className="w-full text-left border-collapse">
                {children}
            </table>
        </div>
    );
}

export function Thead({ children }) {
    return (
        <thead className="bg-institutional-blue/5 border-b border-slate-200">
            {children}
        </thead>
    );
}

export function Th({ children, className }) {
    return (
        <th className={clsx("py-3 px-4 font-semibold text-sm text-institutional-blue whitespace-nowrap", className)}>
            {children}
        </th>
    );
}

export function Tbody({ children }) {
    return (
        <tbody className="divide-y divide-slate-100">
            {children}
        </tbody>
    );
}

export function Tr({ children, className }) {
    return (
        <tr className={clsx("hover:bg-blue-50/30 transition-colors group", className)}>
            {children}
        </tr>
    );
}

export function Td({ children, className }) {
    return (
        <td className={clsx("py-3.5 px-4 text-sm text-slate-700 whitespace-nowrap align-middle", className)}>
            {children}
        </td>
    );
}
