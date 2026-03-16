import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import PublicSplitLayout from './features/auth/PublicSplitLayout';
import StudentLayout from './layouts/StudentLayout';

// Student Pages Placeholders
import Inicio from './features/student/Inicio';
import ActualizarDatos from './features/student/ActualizarDatos';
import InscriptionWizard from './features/enrollment/InscriptionWizard';
const CitasInscripcion = () => <div>Página Citas de Inscripción</div>;
const TaquillaDACE = () => <div>Página Taquilla DACE</div>;
const AsigParalelo = () => <div>Página Asig. en Paralelo</div>;
const ExcesoCreditos = () => <div>Página Excesos de Créditos</div>;
const Apelacion = () => <div>Página Apelación</div>;
const CursosDirigidos = () => <div>Página Cursos Dirigidos</div>;
const CambioEspecialidad = () => <div>Página Cambio de Especialidad</div>;
const CarreraSimultanea = () => <div>Página Carrera Simultánea</div>;
const Retiros = () => <div>Página Retiros</div>;
const Reingreso = () => <div>Página Reingreso</div>;
const AnularSolicitud = () => <div>Página Anular Solicitud</div>;
import SolicitudCarnet from './features/student/SolicitudCarnet';
const VerSolicitudes = () => <div>Página Ver Solicitudes</div>;
const Traslados = () => <div>Página Traslados</div>;
import CambiarContrasena from './features/student/CambiarPassword';
import ProsecucionAcademica from './features/student/ProsecucionAcademica';
const EstadoCuenta = () => <div>Página Estado de Cuenta</div>;
import IngresarDeposito from './features/student/IngresarDeposito';
const SolicitarDocumento = () => <div>Página Solicitar Documento</div>;

export const router = createBrowserRouter([
    {
        path: '/',
        element: <PublicSplitLayout />,
    },
    {
        path: '/login',
        element: <PublicSplitLayout />,
    },
    {
        path: '/estudiante', // Corregido: de /student a /estudiante
        element: <StudentLayout />,
        children: [
            { path: 'inicio', element: <Inicio /> }, // Corregido: para que coincida con /estudiante/inicio

            // Admisión
            { path: 'admision/actualizar-datos', element: <ActualizarDatos /> },
            { path: 'admision/inscripcion', element: <InscriptionWizard /> },
            { path: 'admision/citas', element: <CitasInscripcion /> },

            // Reportes
            { path: 'reportes/taquilla', element: <TaquillaDACE /> },

            // Solicitudes
            { path: 'solicitudes/paralelo', element: <AsigParalelo /> },
            { path: 'solicitudes/exceso-creditos', element: <ExcesoCreditos /> },
            { path: 'solicitudes/apelacion', element: <Apelacion /> },
            { path: 'solicitudes/cursos-dirigidos', element: <CursosDirigidos /> },
            { path: 'solicitudes/cambio-especialidad', element: <CambioEspecialidad /> },
            { path: 'solicitudes/carrera-simultanea', element: <CarreraSimultanea /> },
            { path: 'solicitudes/retiros', element: <Retiros /> },
            { path: 'solicitudes/reingreso', element: <Reingreso /> },
            { path: 'solicitudes/anular', element: <AnularSolicitud /> },
            { path: 'solicitudes/carnet', element: <SolicitudCarnet /> },
            { path: 'solicitudes/ver', element: <VerSolicitudes /> },
            { path: 'solicitudes/traslados', element: <Traslados /> },

            // Administración
            { path: 'administracion/cambiar-contrasena', element: <CambiarContrasena /> },

            // Consultas
            { path: 'consultas/prosecucion', element: <ProsecucionAcademica /> },

            // Caja Estudiantil
            { path: 'caja/estado-cuenta', element: <EstadoCuenta /> },
            { path: 'caja/deposito', element: <IngresarDeposito /> },
            { path: 'caja/documento', element: <SolicitarDocumento /> },
        ],
    },
]);

export function AppRouter() {
    return <RouterProvider router={router} />;
}