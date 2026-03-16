#### **Fase 1: El Esqueleto (Arquitectura y Rutas)**

La IA debe configurar la base del proyecto antes de diseñar nada.

* **El objetivo para la IA:** Crear la estructura de carpetas, instalar dependencias y configurar `react-router-dom` con rutas vacías.
* **Instrucción a darle:** *"Basado en el Spec, dame los comandos de terminal para inicializar el proyecto con Vite y Tailwind. Luego, crea la estructura de carpetas y dame el código exacto de `App.jsx` y un archivo `router.jsx` definiendo todas las rutas del Sitemap (sección 5). Por ahora, los componentes de las rutas pueden retornar un simple `<div>Página X</div>`."*

#### **Fase 2: El Cascarón (Layouts y Navegación)**

La IA debe crear el contenedor donde vivirán todas las pantallas.

* **El objetivo para la IA:** Desarrollar el `StudentLayout`, el Sidebar con todos sus links y el Navbar superior.
* **Instrucción a darle:** *"Ahora vamos a construir los Layouts. Prográmame el `StudentLayout.jsx`. Debe incluir un Topbar y un Sidebar lateral izquierdo. El Sidebar debe renderizar el menú exacto listado en la sección 4.A del Spec, usando componentes tipo Acordeón para agruparlos. Usa Tailwind para asegurar que el Sidebar sea responsivo y se pueda ocultar en pantallas móviles."*

#### **Fase 3: El Cerebro (Mock Data y Estado Global)**

La IA debe crear los datos falsos para que las tablas y perfiles no se vean vacíos.

* **El objetivo para la IA:** Crear los datos simulados y configurar Zustand.
* **Instrucción a darle:** *"Crea un archivo `src/services/mockData.js` que contenga un JSON estructurado con datos falsos siguiendo la Sección 3 del Spec (Un estudiante activo, unas noticias, e historial académico). Luego, crea un archivo `src/store/useStore.js` con Zustand para manejar si el usuario está logueado o no, y para consumir esa data falsa."*

#### **Fase 4: La Cara Pública (Landing y Chatbot)**

La IA debe diseñar la puerta de entrada y la conexión con n8n.

* **El objetivo para la IA:** Crear el Home y el widget flotante.
* **Instrucción a darle:** *"Desarrolla el `PublicLayout` y la vista de la Landing Page mostrando las noticias de nuestro mockData. Además, construye el componente `<ChatbotWidget />` para que flote en la esquina inferior derecha. Deja la función `handleSubmit` del chat comentada y preparada para hacer un fetch a `VITE_N8N_WEBHOOK_URL`."*

#### **Fase 5: Formularios Estrictos (Datos, Caja y Seguridad)**

Aquí la IA aplica las validaciones específicas que le exigimos. Esta fase se divide en dos prompts para no saturarla.

* **Instrucción 5A (Datos y Carnet):** *"Prográmame las vistas de 'Actualizar Datos' y 'Solicitud de Carnet'. En el carnet, implementa la UI para subir archivos y coloca textualmente las reglas de validación de la foto (180x240, fondo blanco, 70% cara, etc.)."*
* **Instrucción 5B (Caja y Contraseña):** *"Desarrolla la vista de 'Ingresar Depósito' exigiendo que el input solo acepte 8 números y el checkbox de Mercantil. Luego, haz 'Cambiar Contraseña' programando la lógica de las 3 preguntas de seguridad dinámicas."*

#### **Fase 6: Tablas de Alta Densidad (Prosecución Académica)**

La IA debe renderizar mucha información sin romper el diseño.

* **El objetivo para la IA:** Construir la vista de récord académico utilizando los datos del `mockData.js`.
* **Instrucción a darle:** *"Vamos con la 'Prosecución Académica'. Basado en la sección 5.6 del Spec, construye esta vista dividida en las 6 secciones exactas. Usa tablas modernas con Tailwind (bordes redondeados, hover en las filas). Al final, debe calcular el Promedio General basado en la data."*

#### **Fase 7: El "Jefe Final" (Wizard de Inscripción)**

Se deja de último porque la IA ya conocerá cómo programó los botones, inputs y el layout.

* **El objetivo para la IA:** Crear el flujo complejo de 4 pasos.
* **Instrucción a darle:** *"Finalmente, desarrolla la joya de la corona: el flujo de 'Inscripción Regulares'. Hazlo como un componente Stepper de 4 pasos. En el Paso 2 (Seleccionar Asignaturas), haz que si el estudiante selecciona más de 20 créditos, salte una notificación tipo Toast diciendo 'Exceso de créditos'. El Paso 3 debe ser un resumen visual listo para imprimir."*

### NUEVO Roadmap de Prompts: Re-estructuración del Login SICEUDO

**Regla Cero:** Antes de empezar, envíale a la IA el "Documento de Especificación Técnica (Spec) - Módulo: Auth" que generamos arriba y dile: *"Lee y memoriza este Spec. Dime 'Entendido' para empezar a programar la nueva vista pública fase por fase"*.

#### **Fase 1: El Esqueleto y el Reloj (Layout Base)**

La IA debe crear la división de la pantalla (35% izquierda / 65% derecha) y el componente del reloj en vivo antes de meterse con formularios complejos.

* **El objetivo para la IA:** Crear el contenedor `PublicSplitLayout.jsx` y el widget `ServerClock.jsx`.
* **Instrucción a darle:** *"Basado en el Spec, vamos a empezar por la Fase 1. Prográmame el componente `ServerClock.jsx` que se actualice cada segundo. Luego, prográmame el contenedor principal `PublicSplitLayout.jsx`. Este layout debe tener la estructura flex/grid responsiva (Panel izquierdo 35% en desktop, apilado en móvil). Por ahora, pon un fondo blanco a la izquierda y un fondo azul a la derecha con textos temporales de 'Aquí va el login' y 'Aquí van las noticias'. Incluye el reloj en la parte inferior del panel izquierdo."*

#### **Fase 2: El Formulario Institucional (Panel Izquierdo)**

Aquí la IA se enfocará en la UI de los inputs, los logos y el modo oscuro, aplicando la regla estricta de no permitir registros.

* **El objetivo para la IA:** Construir `LoginForm.jsx` y ensamblar el panel izquierdo.
* **Instrucción a darle:** *"Excelente. Ahora pasemos a la Fase 2: El Panel Izquierdo. Prográmame el componente `LoginForm.jsx` con los campos de Cédula/Usuario y Contraseña (con el toggle para ver/ocultar texto usando Lucide icons). Recuerda la regla estricta: NO incluyas ningún botón ni enlace de registro. Luego, actualiza el `PublicSplitLayout.jsx` para integrar este formulario, los placeholders para los logos de la UDO y SICEUDO en la parte superior, y el `<ThemeToggle />` para el modo oscuro."*

#### **Fase 3: La Cartelera Interactiva (Panel Derecho)**

La IA diseñará las tarjetas de noticias con ese estilo moderno de cristal (glassmorphism) sobre la imagen de fondo.

* **El objetivo para la IA:** Construir `NewsShowcase.jsx` y conectarlo con los datos falsos.
* **Instrucción a darle:** *"Pasemos a la Fase 3: El Panel Derecho. Crea el componente `NewsShowcase.jsx`. Usa datos simulados (mockData) para renderizar al menos 3 tarjetas de 'Últimas Noticias'. Aplica el efecto glassmorphism (fondo semitransparente con blur) a las tarjetas para que se lean bien sobre cualquier imagen de fondo. Actualiza el `PublicSplitLayout.jsx` para integrar esta cartelera en el lado derecho, poniéndole una imagen de fondo temporal (usa un placeholder de Unsplash) con un degradado oscuro superpuesto."*

#### **Fase 4: Integración en el Enrutador**

La IA te dará las instrucciones exactas para reemplazar la vista vieja con la nueva sin romper las rutas de los estudiantes que ya funcionan.

* **El objetivo para la IA:** Actualizar `router.jsx`.
* **Instrucción a darle:** *"Para terminar esta re-estructuración (Fase 4), dime exactamente cómo debo modificar mi archivo `router.jsx` actual para que la ruta principal `/` y la ruta `/login` rendericen este nuevo `PublicSplitLayout`. Asegúrate de no alterar las rutas protegidas del `/estudiante` que ya configuramos antes."*

### 🤖 Roadmap de Ejecución (AI Prompts) Fase Funcional

**Instrucción Cero (Preparación):**
Antes de empezar con los prompts de abajo, envíale a tu IA el **"Documento de Especificación Técnica (Spec) - SICEUDO Fase Funcional"** que creamos en el mensaje anterior y dile: *"Lee, analiza y memoriza este Spec. Responde solo con 'ENTENDIDO' para comenzar a ejecutarlo por fases."*

Una vez que te diga que entendió, comienza con esta secuencia:

#### **Sprint 1: El Cerebro y los Datos Falsos**
La IA debe crear la base de datos simulada y la lógica global antes de tocar los botones visuales.
* **El objetivo:** Preparar `mockData.js` y `useAuthStore.js`.
* **Prompt para la IA:**
  > "Vamos a ejecutar la Fase 1 del Spec, pero solo la parte de los datos y el estado global. 
  > 1. Crea o actualiza el archivo `src/services/mockData.js` con las 3 entidades descritas en el Spec (usuarios, historialAcademico y ofertaAcademica). Crea al menos 1 usuario administrador y un par de materias.
  > 2. Prográmame el archivo `src/store/useAuthStore.js` utilizando Zustand y persistencia (`localStorage`). Implementa la lógica de la función `login` cruzando los datos con el `mockData.js` que acabas de crear (con el setTimeout de 800ms) y la función `logout`.
  > Dame únicamente el código completo de estos dos archivos."

#### **Sprint 2: Conectar el Login a la Interfaz**
Ahora que el cerebro existe, la IA debe hacer que el panel de inicio de sesión funcione de verdad.
* **El objetivo:** Actualizar `LoginForm`, `Topbar` y `Sidebar`.
* **Prompt para la IA:**
  > "Perfecto. Ahora vamos a conectar la UI al estado global que creaste, terminando así la Fase 1 del Spec.
  > 1. Actualiza `src/features/auth/components/LoginForm.jsx`: Conéctalo a `useAuthStore`. Maneja el estado de carga ('Verificando...') y muestra errores si las credenciales fallan. Si hay éxito, redirige a `/estudiante/inicio`.
  > 2. Actualiza `src/components/layout/Topbar.jsx` para que lea y muestre dinámicamente el `user.nombre`.
  > 3. Actualiza `src/components/layout/Sidebar.jsx` para que el botón 'Cerrar Sesión' ejecute el `logout()` y redirija a `/login`.
  > Dame el código actualizado de estos tres componentes."

#### **Sprint 3: Tablas Dinámicas**
La IA debe borrar el código estático de las notas y hacerlo reactivo a la base de datos falsa.
* **El objetivo:** Dar vida a `ProsecucionAcademica.jsx`.
* **Prompt para la IA:**
  > "Pasemos a la Fase 2 del Spec: Tablas Dinámicas de Alta Densidad.
  > Reescribe el componente `src/features/student/ProsecucionAcademica.jsx`. Elimina los datos quemados (hardcoded) en el JSX. Necesito que importes `historialAcademico` de nuestro `mockData.js` y uses un `.map()` para generar las filas de la tabla. 
  > Aplica estrictamente las reglas de negocio (UX) para pintar de verde las notas aprobadas y de rojo las reprobadas. Incluye el Empty State por si no hay notas. Dame el código completo."

#### **Sprint 4: Formularios con UX Realista**
La IA programará simulaciones de guardado para que el sistema se sienta profesional.
* **El objetivo:** Actualizar `ActualizarDatos` e `IngresarDeposito`.
* **Prompt para la IA:**
  > "Pasemos a la Fase 3 del Spec: Interactividad UX en Formularios.
  > Actualiza los componentes `src/features/student/ActualizarDatos.jsx` y `src/features/student/IngresarDeposito.jsx`. 
  > Implementa el flujo descrito: prevenir default, activar `isSubmitting` a `true` (deshabilitando el botón y cambiando su texto a 'Procesando...'), ejecutar el `setTimeout` de 1500ms y luego mostrar la notificación/alerta verde de éxito y limpiar los campos. Dame el código completo de ambos."

#### **Sprint 5: La Lógica Matemática (El Jefe Final)**
La IA deberá hacer cálculos en tiempo real y bloquear acciones si el estudiante intenta hacer trampa.
* **El objetivo:** Dotar de inteligencia al `InscriptionWizard.jsx`.
* **Prompt para la IA:**
  > "Para cerrar esta etapa, ejecutemos la Fase 4 del Spec: Lógica Matemática del Wizard.
  > Actualiza `src/features/enrollment/InscriptionWizard.jsx` (específicamente la sección del Paso 2). 
  > Implementa la constante `MAX_CREDITS = 21`. Importa la `ofertaAcademica` del mockData. Haz que al marcar materias se sumen los créditos en tiempo real. Bloquea el checkbox si la selección supera el máximo permitido y muestra la alerta correspondiente. Muestra el contador 'Créditos: X / 21' reactivo. Dame el código del Wizard completo y funcional."