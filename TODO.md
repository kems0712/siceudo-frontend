# TODO: Proyecto Sistema Académico SICEUDO (Modernización Frontend)

Lista de tareas exhaustiva para la IA desarrolladora, basada en el Roadmap y el Spec (Fase Funcional y Módulo Auth).

## Fase 1: El Esqueleto (Arquitectura y Rutas)
- [x] Inicializar el proyecto localmente usando Vite (React 18+) y configurar Tailwind CSS.
- [x] Instalar dependencias clave: `react-router-dom`, `zustand`, `axios`, iconos (`lucide-react`) y `react-toastify`.
- [x] Generar la estructura de directorios modularizada: `/src/components`, `/src/features`, `/src/layouts`, `/src/services`, `/src/store`.
- [x] Configurar variables de entorno local (`.env` con `VITE_N8N_WEBHOOK_URL`).
- [x] Configurar el enrutador en `src/router.jsx` usando `react-router-dom` con TODAS las rutas basadas en el menú del Spec.
- [x] Crear componentes placeholder (`<div>Página X</div>`) para asociarlos a las rutas tempranas.
- [x] Importar y montar el Provider de Rutas en `src/App.jsx`.

## Fase 2: El Cascarón (Layouts y Navegación)
- [x] Configurar el Design System base en Tailwind (Primary: `bg-blue-800`, Secondary: `bg-orange-500`, Surface: `bg-slate-50`, tipografía, `rounded-lg`).
- [x] Implementar sistema global de notificaciones (Toast) y un componente de Modales de confirmación.
- [x] Desarrollar `StudentLayout.jsx`: Contenedor principal para usuarios logueados con Topbar y Sidebar.
- [x] Desarrollar Sidebar Lateral responsivo (ocultable en móviles `< 1080p`) con menús tipo Acordeón:
  - [x] Inicio
  - [x] Admisión (Actualizar Datos, Inscripción Regulares, Citas de Inscripción)
  - [x] Reportes (Taquilla DACE)
  - [x] Solicitudes (Asig. en Paralelo, Excesos de Créditos, Apelación, Cursos Dirigidos, Cambio de Especialidad, Carrera Simultánea, Retiros, Reingreso, Anular Solicitud, Carnet, Ver Solicitudes, Traslados)
  - [x] Administración (Cambiar Contraseña)
  - [x] Consultas (Prosecución Académica)
  - [x] Caja Estudiantil (Estado de Cuenta, Ingresar Depósito, Solicitar Documento)
  - [x] Cerrar Sesión
- [x] Diseñar y desarrollar Widgets de Panel Derecho (Dashboard):
  - [x] Widget de Calendario Académico.
  - [x] Widget de Descargas (Links simulados).
  - [x] Widget de Soporte (Contacto DACE: `compu.anzoategui@udo.edu.ve`).

## Fase 3: El Cerebro (Mock Data y Estado Global)
- [x] Crear `src/services/mockData.js` con:
  - [x] JSON del estudiante en sesión.
  - [x] JSON de feed de Noticias ficticio.
  - [x] JSON del histórico académico (asignaturas, notas, récord de caja, citas, etc.) y preguntas de seguridad dinámicas.
- [x] Desarrollar el store global en `src/store/useStore.js` con Zustand:
  - [x] Manejo de `isAuthenticated` y datos del `user`.
  - [x] Acciones para leer/escribir sobre el mock data (simulando promesas/tiempos de carga).
  - [x] Persistencia de Theme (Dark/Light mode).

## Fase 4: La Cara Pública (Landing y Chatbot) - Re-estructuración del Login SICEUDO
*Esta fase ahora implementa el diseño "Split-Screen" (Panel Autenticación + Cartelera).*
- [x] Desarrollar widget `ServerClock.jsx` que se actualice cada segundo.
- [x] Desarrollar `PublicSplitLayout.jsx` (Flex/Grid responsivo: Panel izquierdo 35% desktop, apilado en móvil).
- [x] Desarrollar `LoginForm.jsx` (Panel Izquierdo): 
  - [x] Header con `<ThemeToggle />` y placeholders para Logos UDO/SICEUDO.
  - [x] Inputs de Cédula/Usuario y Contraseña (con toggle show/hide de Lucide).
  - [x] **REGLA CRÍTICA:** No incluir NINGÚN enlace o botón de "Registro".
  - [x] Integrar el `ServerClock.jsx` en el footer de este panel.
- [x] Desarrollar `NewsShowcase.jsx` (Panel Derecho):
  - [x] Imagen de cobertura con degradado oscuro (`bg-gradient`).
  - [x] Hero Text de bienvenida.
  - [x] Tarjetas de "Últimas Noticias" consumiendo `mockData.js`, usando efecto glassmorphism (`backdrop-blur-md`).
- [x] Actualizar `router.jsx` para que `/` y `/login` usen el nuevo `PublicSplitLayout` sin romper las rutas de `/estudiante`.
- [x] Construir `<ChatbotWidget />` flotante (esquina inferior derecha) con lógica (comentada) para hacer fetch POST hacia `VITE_N8N_WEBHOOK_URL`.

## Fase 5: Formularios Estrictos (Datos, Caja y Seguridad)
*Regla General: Estados de loading en botones, uso de Toasts y Modales de confirmación para acciones críticas.*
- **Sub-fase 5A: Datos y Carnet**
  - [x] Desarrollar vista 'Actualizar Datos':
    - [x] Bloque 1: Datos Personales (Etnia, Privado Libertad, Textarea para Dirección, etc.).
    - [x] Bloque 2: Datos Académicos (Bachillerato, Promedio, RUSNIES, etc.).
  - [x] Desarrollar vista 'Solicitud de Carnet':
    - [x] Panel de lectura de datos actuales (Cédula, Nombre, etc.).
    - [x] Uploader de foto con instrucciones en texto (Max 1MB, 180x240 px, fondo blanco, 70% cara).
- **Sub-fase 5B: Caja y Contraseña**
  - [x] Desarrollar vista 'Ingresar Depósito':
    - [x] Alerta condicional sobre fechas límite.
    - [x] Input de Depósito con "Validación Estricta" (solo últimos 8 números, sin ceros a la izquierda).
    - [x] Checkbox obligatorio: "¿Utilizó Mercantil en Línea?".
  - [x] Desarrollar vista 'Cambiar Contraseña':
    - [x] Inputs y validación estricta (> 6 caracteres).
    - [x] 3 Drop-downs obligatorios de Preguntas de Seguridad dinámicas del mock data.

## Fase 6: Tablas de Alta Densidad (Prosecución Académica)
- [x] Diseñar el componente `Table` base con UI/UX moderno (bordes redondeados, hover).
- [x] Desarrollar vista de 'Prosecución Académica' usando `mockData.js`, con las 6 secciones de lectura:
  - [x] Datos Académicos Generales.
  - [x] Citas de Inscripción.
  - [x] Semestre Actual (código, asignatura, veces repetidas, estatus).
  - [x] Resumen Académico: Tabla cruzada y **cálculo matemático del Promedio General de Notas**.
  - [x] Solicitudes (historial, oficio, estatus).
  - [x] Medidas Académicas (sanciones, código asignatura, veces rep).

## Fase 7: El "Jefe Final" (Wizard de Inscripción)
- [x] Desarrollar componente Stepper de 4 pasos para 'Inscripción Regulares'.
- [x] Paso 1: Pantalla inicial (Iniciar sesión inscripción / confirmar cita).
- [x] Paso 2: Selección de Asignaturas:
  - [x] Validación Fuerte 1: Bloquear y notificar con Toast si el estudiante pasa de 20 U/C ("Exceso de créditos").
  - [x] Validación Fuerte 2: Prevenir visualmente selección si genera "Choque de horario".
- [x] Paso 3: Comprobante/Resumen Visual pre-impresión simulando ventana PDF.
- [x] Paso 4: Mensaje de éxito y limpieza/desconexión del flujo Wizard.
