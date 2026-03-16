Actúa como un Desarrollador Full-Stack Senior y Arquitecto de Software experto en React, JavaScript y diseño de UI/UX moderno.

**NUEVA FASE 1 CONTEXTO DEL PROYECTO:**
Necesito desarrollar el prototipo funcional del frontend para modernizar el sistema de gestión académica de mi universidad (actualmente un sistema legacy de principios de los 2000). La universidad cuenta con aproximadamente 10.000 alumnos, por lo que el código debe seguir las mejores prácticas de escalabilidad, modularidad y rendimiento. El tiempo de desarrollo del frontend es de menos de un mes, por lo que priorizaremos la reutilización de componentes, una arquitectura limpia y el uso de una librería de estilos moderna (sugiero Tailwind CSS o Material UI).

El proyecto utilizará React con JavaScript (recomiendo Vite para el setup), React Router para la navegación y estado global (Context API o Zustand). Más adelante se conectará a una base de datos real, por lo que debes crear servicios simulados (Mock Data / Fake APIs) que faciliten la futura integración.

**REQUERIMIENTOS FUNCIONALES (MÓDULOS):**

El sistema debe tener dos roles de usuario protegidos por autenticación:

1. **PORTAL PÚBLICO E INFORMATIVO (Home):**
   - Una landing page moderna.
   - Una cartelera de información/noticias que se actualiza semanalmente.
   - Un widget flotante de Chatbot. (IMPORTANTE: Deja preparado un componente `<ChatbotWidget />` diseñado para conectarse fácilmente a través de un iframe o Webhook a un bot de n8n que gestionará preguntas frecuentes).

2. **DASHBOARD DEL ESTUDIANTE:**
   Basado en la estructura del sistema actual, el layout debe tener un Sidebar colapsable y un área de contenido principal. Debe incluir los siguientes módulos:
   - **Inicio / Perfil:** Resumen del semestre actual y datos personales.
   - **Admisión e Inscripción:** Flujo paso a paso (Wizard de 4 pasos) para inscripciones regulares y actualización de datos (visualización de formulario con validaciones).
   - **Consultas (Prosecución Académica):** Tablas modernas con filtros para ver récord académico, materias cursadas, aprobadas, créditos y horarios.
   - **Solicitudes:** Formularios para trámites como: Asignaturas en paralelo, Exceso de créditos, Retiro de asignaturas, Reingreso y Solicitud de Carnet (con carga de foto UI).
   - **Caja Estudiantil:** Vista del estado de cuenta y formulario para reportar ingresos/depósitos bancarios.

3. **DASHBOARD DEL ADMINISTRADOR / PROFESOR:**
   - Panel para gestión y publicación de las noticias semanales del portal principal.
   - Módulo para carga de calificaciones (actas) y revisión de estudiantes inscritos.

**REQUERIMIENTOS TÉCNICOS Y MEJORES PRÁCTICAS:**
- **Estructura de Carpetas:** Utiliza una arquitectura basada en "Features" o modular (ej. `/src/features/students`, `/src/components/common`, `/src/hooks`, `/src/services`).
- **Clean Code:** Componentes pequeños, separación de la lógica de negocio de la UI (Custom Hooks).
- **UI/UX:** Diseño responsivo (Mobile First), uso de modales, alertas tipo "toast" para retroalimentación, y "skeleton loaders" o "spinners" para simular la carga de datos.
- **Transición sin fricción:** Como se busca cambiar el sistema en menos de un mes, la interfaz nueva debe ser intuitiva pero respetar la nomenclatura del sistema viejo para no confundir a los 10.000 alumnos.

**INSTRUCCIONES DE ENTREGA (PASO A PASO):**
Para no saturar la respuesta, quiero que trabajemos de forma iterativa. Por favor, realiza lo siguiente en este orden exacto:

1. **Paso 1:** Preséntame la estructura de carpetas sugerida para el proyecto y las dependencias (package.json) que recomiendas instalar.
2. **Paso 2:** Escribe el código del `App.jsx` y la configuración del enrutador (`react-router-dom`) manejando las rutas públicas y protegidas por rol.
3. **Paso 3:** Escribe el código del "Layout" principal (Sidebar y Navbar) moderno y responsivo.

Actúa como un Diseñador UI Senior especializado en UX y Desarrollador Front-End experto en React, Vite y Tailwind CSS.

**CONTEXTO DEL PROYECTO:**
Estamos modernizando el sistema SICEUDO de la Universidad de Oriente. Ya tenemos la estructura base, el enrutador y el Layout Estudiantil con modo oscuro funcional (usando Zustand en `useThemeStore`).

**REQUERIMIENTO PRINCIPAL:**
Necesito re-estructurar completamente la vista pública de acceso (`/` o `/login`). El diseño debe pasar de ser una simple tarjeta de login a una experiencia de pantalla completa (Full-Screen) dividida en dos secciones principales, inspirada en los conceptos visuales de las imágenes adjuntas.

**NUEVAS INSTRUCCIONES DETALLADAS DE IMPLEMENTACIÓN:**

1.  **Layout General (Split-Screen):**
    * Crea una vista responsive de pantalla completa (h-screen).
    * **En escritorio (lg):** Divide la pantalla en un panel izquierdo (aprox. 35-40% de ancho) para el login y un panel derecho (resto del ancho) para noticias/imágenes.
    * **En móvil:** El panel derecho (noticias) debe pasar a estar debajo o encima del login de forma ordenada, o convertirse en un fondo suave.

2.  **Panel Izquierdo: Sección de Login Estricto:**
    * **Estilo:** Fondo limpio (blanco en claro / gris muy oscuro en oscuro), padding generoso.
    * **Logos Institucionales:** En la parte superior del panel, coloca el Logo de la Universidad de Oriente y el Logo de SICEUDO de forma armónica (uno al lado del otro o uno arriba del otro centrados).
    * **El Formulario (Basado en imagen_1.07.39):**
        * Título: "Iniciar Sesión" (o similar).
        * Inputs modernos con bordes sutiles: Un campo para Cédula/Usuario y un campo para Contraseña (con icono de ojo para mostrar/ocultar).
        * Link: "Olvidó su contraseña?".
        * Botón Principal: "Ingresar" (usando el azul institucional de la UDO, cambiando a naranja en hover).
    * **REGLA CRÍTICA DE UX (Basado en imagen_1.07.39):** NO incluyas el link de "Registrate" ni la sección de registro. El personal administrativo se encarga de eso. Borra esa parte del diseño.
    * **Hora del Servidor:** Un poco más abajo del formulario, crea una tarjeta o sección pequeña y elegante con borde redondeado que muestre: "Hora del Servidor: [Día], [DD] de [Mes] de [AAAA] - [HH:MM:SS]". Por ahora, simula esta hora usando JS client-side, pero deja el componente listo para recibir data de un backend en el futuro.

3.  **Panel Derecho: Sección de Imágenes y Noticias (Basado en image_5293f7):**
    * **Estilo:** Fondo con una imagen de alta calidad de la universidad (o un slider) con un overlay oscuro degradado para garantizar la legibilidad del texto blanco.
    * **Contenido:**
        * Un título grande y motivador sobre la UDO.
        * Una sección de "Últimas Noticias" o "Cartelera Informativa".
        * Usa el `mockData.js` que ya tenemos para renderizar tarjetas de noticias bonitas con título, fecha y un breve resumen.
    * **Botón de Acción (Opcional pero recomendado):** Un botón transparente con borde blanco que invite a explorar la landing page si el login se hace scroll en móvil.

4.  **Integración de Modo Oscuro (Basado en imagen_1.07.40):**
    * Usa el store de Zustand existente (`useThemeStore`). Asegúrate de colocar el componente `<ThemeToggle />` en una esquina visible del panel de login para que sea fácil cambiar de tema antes de entrar.
    * Aplica clases `dark:` estrictas:
        * Panel Login: `bg-white dark:bg-slate-950`, textos `text-slate-900 dark:text-slate-100`.
        * Inputs: `dark:bg-slate-800 dark:border-slate-700`.
        * Panel Noticias: Mantenlo oscuro o usa el azul oscuro institucional (`bg-blue-950`).

**ENTREGABLES:**
Por favor, dame el código completo y actualizado de los componentes necesarios (ej. `src/features/auth/LoginPage.jsx`) y explícame cómo integrarlo en el `router.jsx` público existente sin romper nada. Mantén la lógica de login simulada por ahora.

Espera mi confirmación después del Paso 3 para empezar a desarrollar los componentes específicos como la pantalla de Prosecución Académica o el Flujo de Inscripción.

Actúa como un Ingeniero de Software Senior especializado en React, Zustand y Tailwind CSS.

**NUEVA FASE 2 CONTEXTO DEL PROYECTO: Fase Funcional**
Actualmente tenemos la interfaz (UI) del sistema universitario SICEUDO construida y enrutada correctamente. El diseño base, los Layouts (con modo oscuro) y las rutas públicas/privadas funcionan perfecto. 
Nuestra meta ahora es convertir esta maqueta estática en un prototipo completamente funcional conectando el "cerebro" (estado global y datos falsos) con los componentes.

**EL ROADMAP DE FUNCIONALIDAD (Nuestras 4 Metas):**

**1. Autenticación Realista (Prioridad Alta)**
- **Objetivo:** El sistema debe saber quién está conectado.
- **Acción:** Conectar `LoginForm.jsx` con Zustand (`useAuthStore`). Al ingresar credenciales válidas cruzadas con `mockData.js`, guardar el usuario en el estado y redirigir. El `Topbar.jsx` debe leer este estado y mostrar el nombre real del usuario (ej. "Keiber Medina") en lugar de un texto estático.

**2. Poblar Tablas de Alta Densidad (Prioridad Media)**
- **Objetivo:** Dinamizar la vista de `ProsecucionAcademica.jsx`.
- **Acción:** Eliminar los datos "hardcoded" (escritos a mano) en el HTML. Importar el historial de notas desde `mockData.js` y generar la tabla dinámicamente usando `.map()`. Debe ser reactiva a cambios en los datos.

**3. Interactividad en los Formularios (Prioridad Media)**
- **Objetivo:** Simular peticiones a la base de datos con UX moderno.
- **Acción:** En `IngresarDeposito.jsx` y `ActualizarDatos.jsx`, implementar estados de carga (`isSubmitting`). Al hacer clic en guardar, el botón debe mostrar un spinner o texto "Cargando...". Tras un `setTimeout` de 1.5s, lanzar una notificación tipo Toast (verde) indicando el éxito de la operación.

**4. El "Jefe Final": Lógica del Wizard de Inscripción (Prioridad Alta)**
- **Objetivo:** Darle inteligencia a `InscriptionWizard.jsx`.
- **Acción:** Implementar la lógica matemática y de negocio. Al seleccionar materias, sumar los créditos en tiempo real. Configurar un tope máximo de créditos; si el estudiante lo supera, bloquear la selección y mostrar una alerta estricta.

---

**REGLAS ESTRICTAS DE DESARROLLO:**
- **No rompas lo que funciona:** Mantén intactas las clases de Tailwind CSS, el enrutador (`react-router-dom`) y el modo oscuro que ya existen.
- **No alucines librerías:** Usa estrictamente Zustand para el estado global y Lucide React para iconos.
- **Divide y Vencerás:** Para asegurar la calidad del código y evitar recortes, desarrollaremos esto fase por fase.

**TU TAREA INMEDIATA (EJECUTA SOLO LA FASE 1):**
Comencemos con la Autenticación Realista. Entrégame el código completo y actualizado de los siguientes 3 archivos:
1. `src/store/useAuthStore.js`: Crea el store de Zustand con soporte para persistencia (`localStorage`), función `login(cedula, password)` que valide contra un usuario de prueba (ej. cedula: "admin", nombre: "Keiber Medina", rol: "Estudiante") y función `logout()`.
2. `src/features/auth/components/LoginForm.jsx`: Conéctalo al `login` del store. Muestra error visual si las credenciales fallan, y navega a `/estudiante/inicio` si son correctas.
3. `src/components/layout/Topbar.jsx`: Conéctalo al store para que renderice dinámicamente el nombre del usuario logueado en la esquina superior derecha.

Dime "ENTENDIDO" y procede a darme el código de la Fase 1.