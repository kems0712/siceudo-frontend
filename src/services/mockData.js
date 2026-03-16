export const MOCK_USER = {
    id: '27123456',
    cedula: 'V-27.123.456',
    nombres: 'Keiber Enrique',
    apellidos: 'Medina Seijas',
    genero: 'MASCULINO',
    tipoSangre: 'O+',
    estadoCivil: 'SOLTERO',
    nacionalidad: 'VENEZOLANO',
    fechaNacimiento: '1998-05-15',
    etnia: 'NINGUNA',
    pais: 'VENEZUELA',
    estado: 'ANZOATEGUI',
    ciudad: 'PUERTO LA CRUZ',
    condicionResidencia: 'PROPIA',
    privadoLibertad: 'NO',
    direccion: 'URB. LOS CEREZOS, SECTOR 2, CALLE 4, CASA 12.',
    telefono: '0281-2000000',
    celular: '0414-8000000',
    email: 'luis.perez@udo.edu.ve',

    // Datos Académicos (Bachillerato)
    annoGraduacion: '2021',
    becado: 'NO',
    promedioBachillerato: '18.50',
    titulo: 'BACHILLER EN CIENCIAS',
    plantel: 'Liceo Bolivariano Tomás Ignacio Potentini',
    rusnies: '1234567890',

    // Estatus Universitario
    especialidad: 'INGENIERÍA EN SISTEMAS - 48',
    estatus: 'REGULAR',
    ingreso: '2022-3',
    modalidad: 'NUEVO INGRESO',
    clasificacion: 'PREGRADO',
    citaInscripcion: {
        fecha: '2026-03-20',
        hora: '08:30 AM'
    }
};

export const MOCK_NOTICIAS = [
    {
        id: 1,
        titulo: 'Proceso de Inscripción Regulares Semestre 2026-I',
        fecha: '2026-03-10',
        resumen: 'Se informa a la comunidad estudiantil que el proceso de inscripción para el semestre 2026-I iniciará el próximo 20 de marzo. Es indispensable actualizar sus datos previamente.',
        categoria: 'ACADÉMICO'
    },
    {
        id: 2,
        titulo: 'Jornada de Carnetización para Nuevo Ingreso',
        fecha: '2026-03-05',
        resumen: 'Atención Bachilleres de la cohorte 2025-II, la jornada especial de expedición de carnet será realizada en el auditorio central los días 15 y 16 de marzo.',
        categoria: 'DACE'
    },
    {
        id: 3,
        titulo: 'Mantenimiento del Sistema de Caja Estudiantil',
        fecha: '2026-03-01',
        resumen: 'El módulo de pagos y transferencias estará en mantenimiento este fin de semana. Por favor registrar sus depósitos bancarios antes del viernes para evitar retrasos.',
        categoria: 'ADMINISTRACIÓN'
    }
];

export const MOCK_HISTORIAL = {
    semestreActual: [
        { codigo: '007-1523', asignatura: 'COMPILADORES', seccion: '01', repetidas: 0, retiradas: 0, estatus: 'CURSANDO', ucs: 3 },
        { codigo: '007-1623', asignatura: 'INGENIERIA DE SOFTWARE', seccion: '02', repetidas: 1, retiradas: 0, estatus: 'CURSANDO', ucs: 3 },
        { codigo: '007-1823', asignatura: 'INTELIGENCIA ARTIFICIAL', seccion: '01', repetidas: 0, retiradas: 0, estatus: 'CURSANDO', ucs: 3 },
    ],
    asignaturas: [
        { codigo: '007-1113', asignatura: 'PROGRAMACION I', inscritos: 1, cursados: 1, aprobados: 1, retirados: 0, nota: 7 },
        { codigo: '007-1213', asignatura: 'PROGRAMACION II', inscritos: 2, cursados: 2, aprobados: 1, retirados: 1, nota: 6 },
        { codigo: '007-1313', asignatura: 'SISTEMAS OPERATIVOS', inscritos: 1, cursados: 1, aprobados: 1, retirados: 0, nota: 8 },
        { codigo: '007-1413', asignatura: 'BASES DE DATOS', inscritos: 1, cursados: 1, aprobados: 1, retirados: 0, nota: 7 },
        { codigo: '008-1814', asignatura: 'MATEMATICAS I', inscritos: 1, cursados: 1, aprobados: 1, retirados: 0, nota: 5 },
        { codigo: '008-1824', asignatura: 'MATEMATICAS II', inscritos: 1, cursados: 1, aprobados: 1, retirados: 0, nota: 6 },
    ],
    solicitudes: [
        { id: 'SOL-1209', tipo: 'RETIRO PARCIAL', fecha: '2025-10-15', aprobacion: 'SÍ', oficio: 'OF-2025-88', estatus: 'PROCESADA' },
        { id: 'SOL-1304', tipo: 'EXCESO DE CRÉDITOS', fecha: '2026-02-10', aprobacion: 'PENDIENTE', oficio: '-', estatus: 'EN REVISIÓN' }
    ],
    medidasAcademicas: [
        { id: 1, tipo: 'ARTICULO 45', especialidad: 'INGENIERÍA EN SISTEMAS', asignatura: 'ESTRUCTURAS DISCRETAS I', veces: 3, periodo: '2019-2' }
    ]
};

export const MOCK_OFERTA_ACADEMICA = [
    { id: 1, codigo: '007-1523', asignatura: 'COMPILADORES', creditos: 3, secciones: [{ sec: '01', horario: 'LUN 08-10, MIE 08-10', cupos: 5 }] },
    { id: 2, codigo: '007-1623', asignatura: 'INGENIERIA DE SOFTWARE', creditos: 3, secciones: [{ sec: '01', horario: 'MAR 10-12, JUE 10-12', cupos: 0 }, { sec: '02', horario: 'LUN 10-12, MIE 10-12', cupos: 15 }] },
    { id: 3, codigo: '007-1823', asignatura: 'INTELIGENCIA ARTIFICIAL', creditos: 3, secciones: [{ sec: '01', horario: 'MAR 08-10, JUE 08-10', cupos: 12 }] },
    { id: 4, codigo: '007-2023', asignatura: 'SISTEMAS DISTRIBUIDOS', creditos: 3, secciones: [{ sec: '01', horario: 'LUN 14-16, MIE 14-16', cupos: 8 }] },
    { id: 5, codigo: '008-1014', asignatura: 'MATEMATICAS V', creditos: 4, secciones: [{ sec: '01', horario: 'MAR 08-10, JUE 08-10', cupos: 20 }] }, // Choque temporal
];
