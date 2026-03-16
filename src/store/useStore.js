import { create } from 'zustand';
import { MOCK_USER, MOCK_NOTICIAS, MOCK_HISTORIAL, MOCK_OFERTA_ACADEMICA } from '../services/mockData';

export const useStore = create((set) => ({
    isAuthenticated: false, // Controlará acceso de rutas
    user: MOCK_USER,
    noticias: MOCK_NOTICIAS,
    historial: MOCK_HISTORIAL,
    ofertaAcademica: MOCK_OFERTA_ACADEMICA,

    // Actions Mocks
    login: (cedula, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (password.length >= 6) {
                    set({ isAuthenticated: true });
                    resolve();
                } else {
                    reject(new Error("Contraseña o usuario inválido."));
                }
            }, 1000);
        });
    },

    logout: () => set({ isAuthenticated: false }),

    updateUser: (newData) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                set((state) => ({ user: { ...state.user, ...newData } }));
                resolve();
            }, 1200);
        });
    },

    addSolicitud: (solicitud) => set((state) => ({
        historial: {
            ...state.historial,
            solicitudes: [solicitud, ...state.historial.solicitudes]
        }
    })),

    pagarDeposito: (deposito) => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(true), 1500);
        })
    }
}));
