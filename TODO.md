# TODO: Proyecto Sistema Académico SICEUDO (Modernización Frontend)

Esta lista de tareas consolida todos los requerimientos especificados en el Roadmap y en el Documento de Especificación Técnica, organizada por fases lógicas de desarrollo.

## Fase 1: El Esqueleto (Arquitectura y Rutas)
- [ ] Inicializar el proyecto usando Vite (React 18+) y configurar Tailwind CSS.
- [ ] Instalar dependencias clave: `react-router-dom`, `zustand`, `axios`, biblioteca de iconos (ej. `lucide-react`) y cualquier librería auxiliar necesaria (ej. react-toastify).
- [ ] Generar la estructura de directorios modularizada: `/src/components`, `/src/features`, `/src/layouts`, `/src/services`, `/src/store`.
- [ ] Configurar variables de entorno en archivo local (ej. `.env` con `VITE_N8N_WEBHOOK_URL`).
- [ ] Configurar el enrutador en `src/router.jsx` usando `react-router-dom` definiendo TODAS las rutas en base al menú (Sección 4.A del Spec).
- [ ] Crear componentes de marcador de posición vacíos (`<div>Página X</div>`) para asociarlos a sus respectivas rutas tempranas.
- [ ] Importar y montar el Provider de Rutas en `src/App.jsx`.

## Fase 2: El Cascarón (Layouts y Navegación)
- [ ] Configurar el Design System base en Tailwind según Spec (Color primario: `bg-blue-800`, secundario: `bg-orange-500`, surface: `bg-slate-50`, tipografía, variables para `rounded-lg` y sombras).
- [ ] Implementar un componente/sistema global de notificaciones y toast.
- [ ] Implementar componente de Modales de confirmación para ser utilizado en cualquier acción destructiva a futuro.
- [ ] Desarrollar `StudentLayout.jsx`: Contenedor principal para usuarios logueados que incorpore un Topbar y un Sidebar.
- [ ] Desarrollar el Sidebar Lateral:
    - [ ] Debe ser responsivo (Ocultable u off-canvas en pantallas móviles `<1080p`).
    - [ ] Renderizar menús tipo Acordeón para agrupar módulos exactamente como dicta el Spec:
        - Inicio
        - Admisión (Actualizar Datos, Inscripción Regulares, Citas de Inscripción)
        - Reportes (Taquilla DACE)
        - Solicitudes (Asig. en Paralelo, Excesos de Créditos, Apelación, Cursos Dirigidos, Cambio de Especialidad, Carrera Simultánea, Retiros, Reingreso, Anular Solicitud, Carnet, Ver Solicitudes, Traslados)
        - Administración (Cambiar Contraseña)
        - Consultas (Prosecución Académica)
        - Caja Estudiantil (Estado de Cuenta, Ingresar Depósito, Solicitar Documento)
        - Cerrar Sesión
- [ ] Diseñar y desarrollar Widgets de Panel Derecho (Dashboard):
    - [ ] Widget de Calendario Académico (Fechas clave).
    - [ ] Widget de Descargas (Links simulados para pensums, horarios, etc.).
    - [ ] Widget de Soporte (Contacto visible al DACE: `compu.anzoategui@udo.edu.ve`).

## Fase 3: El Cerebro (Mock Data y Estado Global)
- [ ] Crear `src/services/mockData.js`:
    - [ ] JSON con estructura realista de un estudiante en sesión.
    - [ ] JSON de feed de Noticias para el portal.
    - [ ] JSON de histórico académico completo (asignaturas, notas, medidas, récord de caja, citas, etc.).
- [ ] Desarrollar store en `src/store/useStore.js` con Zustand.
    - [ ] Estado para manejar `isAuthenticated` e información del `user`.
    - [ ] Estado y acciones para leer/escribir sobre la mock data temporal (promesas simuladas para estados de carga en UI).

## Fase 4: La Cara Pública (Landing y Chatbot)
- [ ] Desarrollar `PublicLayout.jsx`: Contenedor sin Sidebar para visitantes y login.
- [ ] Construir la Landing Page principal renderizando la iteración de Noticias (blog style) provenientes del `mockData.js`.
- [ ] Construir `<ChatbotWidget />`:
    - [ ] Flotando en esquina inferior derecha de la Landing/Pública.
    - [ ] Interfaz de mensajes (Usuario / Bot).
    - [ ] Dejar la lógica `handleSubmit` preconfigurada y comentada para hacer el POST vía fetch/Axios hacia el webhook de n8n.

## Fase 5: Formularios Estrictos (Datos, Caja y Seguridad)
> *NOTA GENERAL:* Todo botón de submit debe tener estado de `loading`, todo éxito o fallo debe generar un `Toast` visual, y no debe haber acciones críticas sin modales de re-confirmación.

- **Fase 5A: Datos y Carnet**
    - [ ] Desarrollar vista 'Actualizar Datos':
        - [ ] Dividido visualmente en dos bloques (Tarjetas o Acordeones).
        - [ ] Bloque 1 - Datos Personales: Contemplar todos los campos del spec (Etnia, Privado Libertad, Dirección Textarea, etc.).
        - [ ] Bloque 2 - Datos Académicos: Bachillerato, Promedio, Plantel, RUSNIES, etc.
    - [ ] Desarrollar vista 'Solicitud de Carnet':
        - [ ] Panel superior de vista en solo lectura de (Cédula, Nombre, Especialidad, Estatus, Email).
        - [ ] Sistema UI de subida de fotos mostrando instrucciones estrictas en texto: (Tamaño máx 1MB, dimensiones 180x240 px, relación 3:4, fondo blanco, 70% cara, sin accesorios).
- **Fase 5B: Caja y Contraseña**
    - [ ] Desarrollar vista 'Ingresar Depósito':
        - [ ] Mostrar alerta condicional referente a fechas de depósito válida.
        - [ ] Input de Depósito con "Validación Estricta": Solo acepta los **últimos 8 dígitos** numéricos e impedir validación de ceros a la izquierda.
        - [ ] Checkbox obligatorio condicional: "¿Utilizó Mercantil en Línea?".
    - [ ] Desarrollar vista 'Cambiar Contraseña':
        - [ ] Inputs (Actual, Nueva, Repetir Nueva). Validación obligatoria: `> 6` caracteres.
        - [ ] Incluir obligatoriamente la lógica de Tres (3) Drop-downs de preguntas de seguridad dinámicas generadas desde el mock (ej. "¿Tu año de ingreso fue X?").

## Fase 6: Tablas de Alta Densidad (Prosecución Académica)
- [ ] Diseñar el componente Table base según el UI/UX exigido (bordes redondeados, colores de header suaves, hover de fila on-mouse-over).
- [ ] Desarrollar vista de 'Prosecución Académica' (Basado en la sub-sección 5.6 del Spec) fraccionada en 6 componentes de lectura interconectados al MockData:
    - [ ] (1) Datos Académicos Generales (Especialidad, estatus actual, ingreso).
    - [ ] (2) Cita de Inscripción (Día, hora).
    - [ ] (3) Semestre Actual (Tabla de asignaturas con estado, veces repetidas).
    - [ ] (4) Resumen Académico: Tabla cruzada (inscritos/aprobados/cursados). *Debe calcular el Promedio General de Notas matemáticamente.*
    - [ ] (5) Solicitudes: Tabla del historial de tramites estatus.
    - [ ] (6) Medidas Académicas: Tabla con sanciones o medidas tomadas sobre código de asignatura.

## Fase 7: El "Jefe Final" (Wizard de Inscripción)
- [ ] Desarrollar el flujo Stepper de 4 pasos para la 'Inscripción Regulares'.
    - [ ] Paso 1: Pantalla inicial, Iniciar sesión de inscripción y confirmar cita.
    - [ ] Paso 2: Selección de Asignaturas de la oferta académica.
        - [ ] *Validación Fuerte:* Calcular sumatoria de créditos seleccionados y arrojar 'Toast' de "Exceso de créditos" si sobrepasa los 20 U/C bloqueando continuar.
        - [ ] *Validación Fuerte:* Prevenir visualmente agregar materias cuyos horarios hagan Choque entre ellas.
    - [ ] Paso 3: Resumen Visual/Comprobante pre-impresión estático simulando vista PDF con el horario confirmado.
    - [ ] Paso 4: Cierre exitoso y desconexión/reset del flujo de Wizard.
