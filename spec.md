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

# NUEVO Documento de Especificación Técnica (Software Spec) Consolidado
**Proyecto:** Modernización Frontend del Sistema Académico SICEUDO (Universidad de Oriente)
**Stack Tecnológico:** React 18+, JavaScript, Vite, Tailwind CSS, React Router DOM v6, Zustand (Estado Global), Axios (Peticiones HTTP).

## 1. Resumen del Proyecto y Objetivos
Desarrollar un frontend moderno, rápido y responsivo (Mobile-First) para reemplazar el sistema legacy actual. El sistema soporta a ~10.000 estudiantes activos. El objetivo principal es reducir la fricción en procesos clave (inscripción, consulta de notas, pagos) mediante una UI/UX limpia, manteniendo la nomenclatura existente para facilitar la transición de los usuarios. Esta fase contempla solo el Frontend utilizando Mock Data (Fake APIs) para futura integración con un backend real.

## 2. Arquitectura y Estructura del Proyecto
Se utilizará una arquitectura basada en características (Feature-Sliced Design simplificado) para garantizar la escalabilidad.
- `/src/components`: UI reutilizable (Botones, Tablas, Modales, Inputs).
- `/src/features`: Módulos principales (auth, dashboard, enrollment, academic, payments, requests, admin).
- `/src/layouts`: Contenedores de vistas (PublicLayout, StudentLayout, AdminLayout).
- `/src/services`: Mock API functions.
- `/src/store`: Estado global con Zustand.

## 3. Roles y Permisos
- **Invitado (Public):** Acceso a la Landing Page, Noticias, Instructivos y Chatbot.
- **Estudiante (Student):** Acceso a procesos académicos propios, carga de comprobantes, solicitudes, edición de perfil.
- **Administrador/Profesor (Admin):** Gestión de portal, visualización de estudiantes, carga de calificaciones (actas).

## 4. Árbol de Navegación y Layout Estudiantil

**A. Navegación Lateral (Sidebar Colapsable):**
El Sidebar del estudiante debe contener exactamente esta estructura de menús (Acordeones):
- **Inicio**
- **Admisión:** Actualizar Datos, Inscripción Regulares, Citas de Inscripción.
- **Reportes:** Taquilla DACE.
- **Solicitudes:** Asignaturas en Paralelo, Excesos de Créditos, Apelación de Medidas, Cursos Dirigidos, Cambio de Especialidad, Carrera Simultánea, Retiro Parcial, Retiro Total, Reingreso, Anular Solicitud, Carnet, Ver Solicitudes, Traslado de Núcleo.
- **Administración:** Cambiar Contraseña.
- **Consultas:** Prosecución Académica.
- **Caja Estudiantil:** Estado de Cuenta, Ingresar Depósito, Solicitar Documento.
- **Cerrar Sesión**

**B. Panel Derecho (Widgets de Utilidad):**
En el dashboard debe existir una columna derecha o tarjetas que incluyan:
- **Calendario Académico:** Bloque con fechas clave.
- **Descargas:** Links simulados (Horarios de Clases, Pensum de Estudios, Gacetas, Instructivo Nuevo Ingreso, Renuncia Cupo OPSU).
- **Soporte:** Texto visible indicando punto de contacto al correo oficial de DACE (compu.anzoategui@udo.edu.ve).

## 5. Especificación Rigurosa de Módulos y Formularios

### 5.1. Portal Público Informativo
- **Noticias:** Sección tipo blog alimentada por el estado global.
- **Chatbot (n8n Integration):** Componente `<ChatbotWidget />` flotante. Debe estar preparado para hacer un `POST` (fetch/axios) a una URL de Webhook de n8n simulada (`VITE_N8N_WEBHOOK_URL`).

### 5.2. Módulo de Actualización de Datos (Extenso)
Debe dividirse en dos secciones visuales (Tarjetas/Acordeones):
- **Datos Personales:** Identificación, Nombres, Apellidos, Género, Tipo Sangre, Estado Civil, Nacionalidad, Fecha Nacimiento, Etnia, País, Estado, Ciudad, Condición Residencia, Privado Libertad, Dirección (Textarea), Teléfono, Celular, Email.
- **Datos Académicos (Bachillerato):** Año Graduación, Becado (Sí/No), Promedio, Título, Plantel, Número RUSNIES.

### 5.3. Módulo de Solicitudes y Seguridad
- **Carnet Estudiantil:** Muestra datos en solo lectura (Cédula, Nombre, Especialidad, Estatus, Email). El uploader de foto debe indicar reglas estrictas (1 fotografía, max 1MB, 180x240px rel. 3:4, fondo blanco, 70% cara, sin lentes/gorras).
- **Cambiar Contraseña:** Campos de Contraseña Actual, Nueva y Repetir. **Validación:** Mayor a 6 caracteres. Debe incluir 3 Drop-downs de "Preguntas de seguridad" dinámicas (Ej. "¿Tu año de ingreso fue 2019?", "¿Cuántas asignaturas aprobaste el semestre anterior?").

### 5.4. Módulo de Caja Estudiantil
- **Ingresar Depósito:** Alerta condicional ("Ud. puede registrar su pago si depositó antes de [Fecha]").
- **Validación estricta:** El input "Depósito" solo acepta los **últimos 8 números** (omitiendo ceros a la izquierda).
- **Checkbox:** Debe incluir la opción: "¿Utilizó Mercantil en Línea?".

### 5.5. Módulo de Inscripción (Wizard)
- Flujo secuencial (Stepper): (1) Inicia Sesión/Cita, (2) Selecciona Asignaturas (validando topes de créditos y choques de horario), (3) Imprime Constancia (Vista PDF), (4) Cierra Sesión.

### 5.6. Módulo de Consultas (Prosecución Académica)
La vista no es una sola tabla, se divide en 6 secciones de solo lectura:
1. **Datos Académicos:** Especialidad, Estatus, Ingreso, Modalidad, Clasificación.
2. **Cita Inscripción:** Día, Hora.
3. **Semestre Actual:** Tabla (Código, Asignatura, Sección, Repetidas, Retiradas, Estatus).
4. **Resumen Académico:** Tabla cruzada (Inscritos, Cursados, Aprobados, Retirados) y cálculo de "Promedio Gral. de Notas".
5. **Solicitudes:** Tabla (Tipo, Solicitud, Aprobación, Oficio, Estatus).
6. **Medidas Académicas:** Tabla (Tipo, Especialidad, Asignatura, Veces Rep., Periodo).

## 6. Lineamientos de UI/UX (Design System)
- **Colores:** Primary: Azul institucional (`bg-blue-800`). Secondary/Accent: Naranja/Dorado (`bg-orange-500` para acciones principales). Background: Gris claro (`bg-slate-50`).
- **Componentes:** Tailwind para bordes redondeados (`rounded-lg`), sombras suaves y transiciones.
- **Estados:** Todo formulario debe tener estado de `loading`, `success` y `error` (notificaciones "Toast"). Ninguna acción destructiva debe ejecutarse sin modal de confirmación.
- **Responsive:** Perfecto funcionamiento en móvil (360px) y escritorio (1080p). El menú lateral en móviles debe ser ocultable (off-canvas).

# NUEVO Documento de Especificación Técnica (Spec) - Módulo: Auth & Public Landing
**Proyecto:** SICEUDO (Universidad de Oriente)
**Módulo:** Pantalla de Inicio de Sesión y Cartelera Informativa (Split-Screen)
**Stack:** React 18+, Tailwind CSS, Lucide React, Zustand (ThemeStore).

## 1. Resumen del Componente
Reemplazar la vista pública actual por un diseño `Full-Screen` (100vh) dividido en dos paneles principales (Split-Screen). El panel izquierdo actuará como el portal de autenticación estricto, mientras que el panel derecho servirá como una cartelera informativa dinámica con fondo fotográfico. 

## 2. Arquitectura de Archivos Requerida
El desarrollo debe modularizarse de la siguiente manera dentro de la carpeta `src/features/auth/` (o equivalente público):
- `PublicSplitLayout.jsx` (Contenedor principal y grid responsivo)
- `components/LoginForm.jsx` (Lógica del formulario de acceso)
- `components/ServerClock.jsx` (Widget de hora en tiempo real)
- `components/NewsShowcase.jsx` (Tarjetas de noticias iteradas del mockData)

## 3. Especificaciones de Layout y Responsive Grid
- **Contenedor Padre:** `min-h-screen flex flex-col lg:flex-row w-full overflow-hidden`.
- **Comportamiento Desktop (lg y superior):** - Panel Izquierdo (Auth): Ocupa exactamente el 35% o 40% del `viewport` (`lg:w-[35%]`). No debe tener scroll a menos que la pantalla sea muy pequeña en altura.
  - Panel Derecho (Noticias): Ocupa el espacio restante (`lg:flex-1`). Debe permitir scroll interno si hay muchas noticias, o tener su propio layout de tarjetas.
- **Comportamiento Mobile (menor a lg):**
  - Los paneles se apilan verticalmente (`flex-col`). 
  - El Panel Izquierdo (Login) debe ir arriba para priorizar el acceso al sistema.
  - El Panel Derecho (Noticias) fluye debajo.

## 4. Especificación Detallada: Panel Izquierdo (Auth)
**Fondo y Tema:** Blanco en modo claro (`bg-white`), azul/gris muy oscuro en modo oscuro (`dark:bg-slate-950`).
**Estructura Interna (Top a Bottom):**
1. **Header del Panel:**
   - Componente `<ThemeToggle />` posicionado de forma absoluta o en una barra superior discreta (Esquina superior derecha del panel izquierdo).
   - Fila con los **Logos Institucionales**: Logo UDO y Logo SICEUDO. (Crear placeholders con `<img />` y `alt="Logo UDO"`, etc., con alturas max de `h-16`).
2. **Formulario de Ingreso (`LoginForm.jsx`):**
   - Título: "Iniciar Sesión" (`text-2xl font-bold`).
   - Input 1: "Cédula / Usuario" (Icono de usuario de Lucide).
   - Input 2: "Contraseña" (Icono de candado a la izquierda, y botón `eye/eye-off` a la derecha para alternar visibilidad del texto).
   - Enlace: "¿Olvidó su contraseña?" alineado a la derecha, texto pequeño, azul.
   - Botón Submit: "Ingresar". Debe usar el azul institucional (`bg-blue-800`), y en hover pasar al naranja/dorado institucional (`hover:bg-orange-500`) con `transition-colors`.
   - **REGLA DE NEGOCIO CRÍTICA:** Queda estrictamente PROHIBIDO incluir botones, enlaces o textos que inviten a "Registrarse" o "Crear Cuenta". El registro es exclusivamente administrativo.
3. **Footer del Panel (`ServerClock.jsx`):**
   - Tarjeta o banner sutil en la parte inferior del panel.
   - Formato estricto: "Hora del Servidor: [Día], [DD] de [Mes] de [AAAA] - [HH:MM:SS]".
   - Lógica: Usar `useEffect` y `setInterval` cada 1000ms para actualizar un estado local con la hora actual del cliente (simulando la del servidor por ahora).

## 5. Especificación Detallada: Panel Derecho (Noticias)
**Fondo:** Imagen de cobertura (`bg-cover bg-center`) usando un placeholder temporal de la universidad, cubierta por un degradado oscuro (`bg-gradient-to-t from-slate-950/90 to-slate-900/60`) para asegurar contraste con el texto.
**Estructura Interna:**
1. **Hero Text:** Título grande (ej. "Bienvenido a SICEUDO") y un subtítulo motivador. Texto en blanco absoluto.
2. **Cartelera Informativa (`NewsShowcase.jsx`):**
   - Título de sección: "Últimas Noticias".
   - Consumir el arreglo de noticias desde el store global o importando `mockData.js`.
   - Renderizar tarjetas de noticias. Las tarjetas deben tener fondo semitransparente con efecto glassmorphism (`bg-white/10 backdrop-blur-md dark:bg-slate-900/40`), bordes sutiles y texto claro.
   - Datos por tarjeta: Título, Fecha (formateada), y Resumen truncado.

## 6. Manejo de Estados Requeridos
- `showPassword` (boolean): En el formulario para el toggle del tipo de input (`password` vs `text`).
- `currentTime` (Date): En el reloj del servidor, actualizándose cada segundo.
- `theme` (string): Consumido desde Zustand para renderizar íconos o estilos condicionales si Tailwind `dark:` no es suficiente en algún SVG.


# Documento de Especificación Técnica (Spec) - SICEUDO Fase Funcional
**Proyecto:** SICEUDO (Universidad de Oriente - Núcleo Anzoátegui)
**Módulo:** Integración de Lógica de Negocio y Estado Global
**Stack Estricto:** React 18+, Tailwind CSS, Zustand, Lucide React, React Router Dom.

## 1. Resumen Arquitectónico
El objetivo de esta fase es transformar la UI estática en un prototipo funcional. Se implementará un sistema de estado global para la sesión del usuario, renderizado dinámico de tablas basado en mock data, simulaciones de peticiones asíncronas para formularios (UX/UI) y validaciones matemáticas estrictas para el sistema de inscripción.

## 2. Modelo de Datos Simulado (`mockData.js`)
Antes de implementar la UI, se debe estructurar o actualizar el archivo `src/services/mockData.js` con las siguientes entidades:
- **`usuarios`**: Array de objetos con `{ cedula, password, nombre, rol, sede }`. (Ej. cedula: "admin", password: "123").
- **`historialAcademico`**: Array de objetos con `{ semestre, codigoMateria, nombreMateria, creditos, nota, condicion (Aprobado/Reprobado) }`.
- **`ofertaAcademica`**: Array de materias disponibles para inscribir con `{ id, nombre, creditos, seccion, horario, cuposDisponibles }`.

## 3. Especificación: Fase 1 - Autenticación y Estado Global
**Store (`useAuthStore.js`):**
- Utilizar `create` de Zustand e integrarlo con el middleware `persist` para guardar la sesión en `localStorage` (clave: `siceudo-auth`).
- **Estado:** `user` (objeto o null), `isAuthenticated` (boolean).
- **Acciones:**
  - `login(cedula, password)`: Debe simular un delay de red (ej. `setTimeout` de 800ms). Si coincide con el `mockData`, actualiza el estado. Si falla, retorna un error.
  - `logout()`: Limpia el estado y el localStorage.

**Componentes Afectados:**
- **`LoginForm.jsx`**: Implementar estado local para manejo de errores (ej. "Credenciales inválidas") y estado de carga (cambiar texto del botón a "Verificando..."). Redirigir a `/estudiante/inicio` tras éxito usando `useNavigate`.
- **`Topbar.jsx`**: Consumir `useAuthStore`. Renderizar condicionalmente `user.nombre`.
- **`Sidebar.jsx`**: Conectar el botón "Cerrar Sesión" a la acción `logout()` y redirigir a `/login`.

## 4. Especificación: Fase 2 - Tablas Dinámicas de Alta Densidad
**Componente Afectado:** `ProsecucionAcademica.jsx`
- **Lógica de Renderizado:** Eliminar filas hardcoded en el JSX. Importar `historialAcademico` de `mockData.js`.
- **Implementación:** Utilizar el método `.map()` para iterar sobre el historial y generar las filas (`<tr>` y `<td>`).
- **Lógica de Negocio (UX):** - Las notas aprobatorias (>= 10 en la escala de la UDO o la que aplique) deben tener un texto con clase de éxito (`text-green-600 dark:text-green-400`).
  - Las reprobadas deben resaltar en peligro (`text-red-600 dark:text-red-400`).
- **Estado Vacío:** Si el array está vacío, mostrar un componente amigable (Empty State) indicando "No hay registros académicos disponibles".

## 5. Especificación: Fase 3 - Interactividad UX en Formularios
**Componentes Afectados:** `IngresarDeposito.jsx` y `ActualizarDatos.jsx`
- **Estado Local:** Implementar `isSubmitting` (boolean) e `isSuccess` (boolean).
- **Flujo de Interacción:**
  1. Al presionar "Guardar/Procesar", prevenir el default del form.
  2. Setear `isSubmitting` a `true`. El botón debe deshabilitarse (`disabled`) y mostrar un icono de Spinner (de Lucide React) o texto "Procesando...".
  3. Ejecutar un `setTimeout` de 1500ms simulando latencia de servidor.
  4. Finalizado el tiempo, setear `isSubmitting` a `false` y mostrar un Toast o Mensaje de Alerta verde en la parte superior del formulario ("Operación realizada con éxito").
  5. Limpiar los campos del formulario.

## 6. Especificación: Fase 4 - Lógica Matemática del Wizard
**Componente Afectado:** `InscriptionWizard.jsx` (Específicamente el Paso 2 de selección de materias).
- **Estado Local:** `selectedSubjects` (array de IDs) y `currentCredits` (integer).
- **Regla de Negocio Estricta (Tope de Créditos):** - Definir una constante `MAX_CREDITS = 21`.
  - Cada vez que se marca el checkbox de una materia, sumar sus unidades de crédito a `currentCredits`.
  - Si la suma de la materia a seleccionar supera `MAX_CREDITS`, el checkbox debe bloquear la acción (prevenir el check) y lanzar una alerta visual temporal: "Límite de créditos excedido (Max 21 UC)".
- **UI Reactiva:** Mostrar un contador en pantalla en tiempo real: "Créditos seleccionados: X / 21". Si X se acerca a 21, cambiar el color del contador a naranja/rojo preventivo.