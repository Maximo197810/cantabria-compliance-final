
import { Slide, Question } from './types';

export const SLIDES: Slide[] = [
  // MÓDULO 1: MPD
  {
    id: 1,
    title: "Módulo 1: Fundamentos del MPD",
    summary: "El Modelo de Prevención de Delitos (MPD) es nuestra brújula ética y legal.",
    technicalContent: "El MPD es un sistema de gestión diseñado bajo la Ley 30424 y el DL 1352. Su objetivo es prevenir la comisión de delitos como cohecho, lavado de activos y financiamiento del terrorismo. Pesquera Cantabria asume el compromiso de identificar y mitigar estos riesgos de forma proactiva.",
    icon: "🛡️"
  },
  {
    id: 2,
    title: "Módulo 1: Responsabilidad Penal Jurídica",
    summary: "Entender que la empresa y sus líderes pueden ser responsables ante la ley.",
    technicalContent: "La responsabilidad administrativa de la persona jurídica implica que Pesquera Cantabria puede ser sancionada (multas, inhabilitación o disolución) si un colaborador comete un delito en su beneficio. El MPD, correctamente implementado, actúa como un eximente de dicha responsabilidad.",
    icon: "⚖️"
  },
  // MÓDULO 2: ENCARGADO DE PREVENCIÓN
  {
    id: 3,
    title: "Módulo 2: El Guardián del Modelo",
    summary: "El Encargado de Prevención es la figura central de vigilancia.",
    technicalContent: "Designado por el Directorio, el Encargado de Prevención (Compliance Officer) lidera la implementación del modelo. Debe contar con recursos suficientes y acceso directo a la alta dirección para reportar cualquier hallazgo o deficiencia en los controles.",
    icon: "👤"
  },
  {
    id: 4,
    title: "Módulo 2: Autonomía y Reportabilidad",
    summary: "Funciones críticas y la independencia de su cargo.",
    technicalContent: "El Encargado de Prevención elabora informes semestrales sobre la efectividad de los controles. Tiene la autoridad para realizar auditorías internas, supervisar la matriz de riesgos y proponer sanciones ante incumplimientos del código de conducta.",
    icon: "📋"
  },
  // MÓDULO 3: CORRUPCIÓN Y SOBORNO
  {
    id: 5,
    title: "Módulo 3: Tolerancia Cero al Soborno",
    summary: "No aceptamos ventajas indebidas en ninguna circunstancia.",
    technicalContent: "Se prohíbe ofrecer o recibir cualquier objeto de valor (dinero, regalos excesivos, promesas) a funcionarios públicos o privados para influir en una decisión de negocio. La integridad comercial es innegociable en Pesquera Cantabria.",
    icon: "🚫"
  },
  {
    id: 6,
    title: "Módulo 3: Casos de Corrupción Privada",
    summary: "La corrupción entre empresas también es un delito castigado.",
    technicalContent: "El cohecho entre particulares ocurre cuando se paga a un empleado de otra empresa para que nos favorezca en una licitación o compra de insumos. Pesquera Cantabria prohíbe estas prácticas, promoviendo la competencia leal basada en calidad y precio.",
    icon: "🤝"
  },
  // MÓDULO 4: PAGOS DE FACILITACIÓN
  {
    id: 7,
    title: "Módulo 4: Definición de Pagos Irregulares",
    summary: "Identificar los 'pagos para aceitar' procesos administrativos.",
    technicalContent: "Los pagos de facilitación son sumas pequeñas pagadas a funcionarios de bajo nivel para asegurar o agilizar trámites rutinarios a los que ya tenemos derecho. Aunque parezcan inofensivos, son una forma de corrupción prohibida por nuestra política.",
    icon: "💸"
  },
  {
    id: 8,
    title: "Módulo 4: ¿Cómo reaccionar ante una solicitud?",
    summary: "Protocolo de actuación ante la presión de un funcionario.",
    technicalContent: "Si un funcionario solicita un pago irregular, el colaborador debe negarse cortésmente citando las políticas de la empresa. El incidente debe reportarse de inmediato al Encargado de Prevención. No se tomarán represalias si un proceso se retrasa por cumplir la ley.",
    icon: "🛑"
  },
  // MÓDULO 5: LA/FT
  {
    id: 9,
    title: "Módulo 5: Prevención del Lavado de Activos",
    summary: "Evitar que dinero sucio ingrese a nuestra economía.",
    technicalContent: "El lavado de activos es el proceso de ocultar el origen ilícito de fondos. Pesquera Cantabria implementa el sistema de prevención LA/FT para asegurar que todos nuestros ingresos y pagos provengan de fuentes legales y trazables.",
    icon: "🏦"
  },
  {
    id: 10,
    title: "Módulo 5: Señales de Alerta (Red Flags)",
    summary: "Cómo detectar comportamientos sospechosos en clientes o proveedores.",
    technicalContent: "Señales de alerta incluyen: pagos en efectivo de montos elevados, transacciones desde paraísos fiscales, o socios de negocio que se niegan a proporcionar información sobre sus beneficiarios finales. Ante una alerta, se debe escalar el caso a cumplimiento.",
    icon: "🚩"
  },
  // MÓDULO 6: DELITOS TRIBUTARIOS
  {
    id: 11,
    title: "Módulo 6: Transparencia Fiscal",
    summary: "Cumplimiento exacto de nuestras obligaciones con el Estado.",
    technicalContent: "La defraudación tributaria consiste en utilizar artificios para pagar menos impuestos de los debidos. Pesquera Cantabria exige que cada registro contable coincida exactamente con la operación real, sin omisiones ni sobrevaloraciones.",
    icon: "📊"
  },
  {
    id: 12,
    title: "Módulo 6: Veracidad Documentaria",
    summary: "El valor de la factura y el comprobante de pago.",
    technicalContent: "Está prohibida la compra de facturas o el uso de proveedores 'fantasma'. Todo gasto debe tener sustento fehaciente y estar relacionado con el giro del negocio. La contabilidad paralela está estrictamente prohibida.",
    icon: "📝"
  },
  // MÓDULO 7: DELITOS ADUANEROS
  {
    id: 13,
    title: "Módulo 7: Integridad en el Comercio Exterior",
    summary: "Respeto total a la normativa aduanera en exportaciones.",
    technicalContent: "Los delitos aduaneros incluyen el contrabando y la defraudación de rentas de aduana. Al exportar nuestros productos marinos, debemos declarar el valor, peso y especie de forma exacta ante la autoridad correspondiente.",
    icon: "🚢"
  },
  {
    id: 14,
    title: "Módulo 7: Control de Agentes de Aduana",
    summary: "Supervisión de los terceros que actúan en nuestro nombre.",
    technicalContent: "Somos responsables por los actos de los agentes de aduana contratados. Exigimos que sigan procesos legales estrictos y prohíban cualquier contacto irregular con oficiales de aduana para evadir controles o agilizar levantes.",
    icon: "📦"
  },
  // MÓDULO 8: TRÁFICO ILEGAL DE ESPECIES
  {
    id: 15,
    title: "Módulo 8: Sostenibilidad y Legalidad Marina",
    summary: "Protección de nuestros recursos hidrobiológicos.",
    technicalContent: "El tráfico ilegal de especies incluye la extracción de recursos en veda, tallas mínimas no permitidas o especies protegidas. Pesquera Cantabria se alinea con las cuotas de pesca y periodos de veda establecidos por PRODUCE.",
    icon: "🐟"
  },
  {
    id: 16,
    title: "Módulo 8: Control de Origen de Materia Prima",
    summary: "No compramos pesca ilegal.",
    technicalContent: "Antes de procesar materia prima de terceros, validamos los certificados de procedencia y el track de las embarcaciones. Cualquier indicio de pesca INDNR (Ilegal, No Declarada y No Reglamentada) es causal de rechazo inmediato y reporte.",
    icon: "📍"
  },
  // MÓDULO 9: DEBIDA DILIGENCIA
  {
    id: 17,
    title: "Módulo 9: Conociendo a nuestros Socios",
    summary: "La importancia de investigar antes de contratar.",
    technicalContent: "La Debida Diligencia es el proceso de screening que aplicamos a proveedores, clientes y empleados clave. Buscamos identificar antecedentes penales, presencia en listas negras (OFAC, ONU) o vínculos políticos riesgosos.",
    icon: "🔍"
  },
  {
    id: 18,
    title: "Módulo 9: Debida Diligencia Continuada",
    summary: "El monitoreo no termina con la firma del contrato.",
    technicalContent: "La evaluación de riesgos se actualiza anualmente o cuando hay cambios significativos en la estructura del socio de negocio. Si un proveedor cae en una lista de sancionados, Pesquera Cantabria se reserva el derecho de resolver el contrato.",
    icon: "🔄"
  },
  // MÓDULO 10: DONACIONES POLÍTICAS
  {
    id: 19,
    title: "Módulo 10: Neutralidad Corporativa",
    summary: "Pesquera Cantabria no participa en política partidaria.",
    technicalContent: "La empresa mantiene una postura neutral. Están prohibidos los aportes económicos, directos o indirectos, a campañas electorales, candidatos o partidos políticos a nombre de la empresa.",
    icon: "🗳️"
  },
  {
    id: 20,
    title: "Módulo 10: Uso de Recursos de la Empresa",
    summary: "Protección de activos frente a intereses políticos.",
    technicalContent: "Queda prohibido el uso de instalaciones, vehículos, tiempo laboral de colaboradores o cualquier activo de la empresa para actividades de proselitismo político. Los colaboradores pueden participar en política a título personal y fuera de horas de trabajo.",
    icon: "🏢"
  },
  // MÓDULO 11: CANAL DE DENUNCIAS
  {
    id: 21,
    title: "Módulo 11: Voz de Alerta",
    summary: "Tu herramienta para reportar lo que no está bien.",
    technicalContent: "El Canal de Denuncias es un medio seguro (web, teléfono o correo) gestionado bajo principios de confidencialidad. Permite reportar cualquier sospecha de incumplimiento al MPD o al Código de Ética de forma anónima.",
    icon: "📞"
  },
  {
    id: 22,
    title: "Módulo 11: Política de No Represalias",
    summary: "Protección total al denunciante de buena fe.",
    technicalContent: "Pesquera Cantabria garantiza que ningún colaborador será sancionado, despedido o discriminado por presentar una denuncia honesta. Aquellos que intenten identificar o castigar a un denunciante enfrentarán sanciones severas.",
    icon: "🛡️"
  },
  // MÓDULO 12: CONCLUSIÓN Y EXAMEN
  {
    id: 23,
    title: "Módulo 12: Resumen del Compromiso",
    summary: "La ética es la base de nuestro crecimiento.",
    technicalContent: "Hemos revisado los riesgos penales, los controles y las responsabilidades. El cumplimiento no es solo evitar sanciones, es asegurar que Pesquera Cantabria sea una empresa ejemplar y sostenible en el tiempo.",
    icon: "✨"
  },
  {
    id: 24,
    title: "Módulo 12: Preparación para el Simulador",
    summary: "Pon a prueba tus conocimientos ahora.",
    technicalContent: "A continuación, enfrentarás un cuestionario de 7 preguntas. Recuerda que cada decisión en el examen refleja el criterio que aplicarás en tu trabajo diario. ¡Mucho éxito!",
    icon: "📝"
  }
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "¿Quién es el máximo responsable de supervisar el Modelo de Prevención y reportar al Directorio?",
    options: ["El Gerente de Ventas", "El Encargado de Prevención", "El Ministerio de la Producción", "El Sindicato de Trabajadores"],
    correctAnswer: 1 // Respuesta B
  },
  {
    id: 2,
    text: "Si un proveedor ofrece un beneficio personal a cambio de un contrato, usted debe:",
    options: ["Aceptar si nadie se entera", "Negociar un descuento para la empresa", "Rechazarlo y reportarlo al Canal de Denuncias", "Consultar con sus compañeros"],
    correctAnswer: 2 // Respuesta C
  },
  {
    id: 3,
    text: "Los pagos de facilitación en Pesquera Cantabria están:",
    options: ["Estrictamente prohibidos en todo caso", "Permitidos si son montos menores a $10", "Permitidos solo en aduanas", "Obligatorios para ganar tiempo"],
    correctAnswer: 0 // Respuesta A
  },
  {
    id: 4,
    text: "Antes de recibir materia prima de un nuevo proveedor de flota, se exige:",
    options: ["Solo el nombre del barco", "Certificado de origen legal y validación de veda", "Un apretón de manos", "Pago adelantado en efectivo"],
    correctAnswer: 1 // Respuesta B
  },
  {
    id: 5,
    text: "El Canal de Denuncias garantiza la anonimidad y la:",
    options: ["Publicación de la denuncia en redes", "No represalia al denunciante de buena fe", "Sanción inmediata sin investigar", "Bonificación económica al denunciante"],
    correctAnswer: 1 // Respuesta B
  },
  {
    id: 6,
    text: "¿Qué riesgo se mitiga mediante el proceso de 'Debida Diligencia' de socios de negocio?",
    options: ["Riesgo de clima laboral", "Riesgo de mal tiempo en el mar", "Riesgo de vinculación con ilícitos o corrupción", "Riesgo de falta de stock de uniformes"],
    correctAnswer: 2 // Respuesta C
  },
  {
    id: 7,
    text: "Las donaciones políticas a nombre de la empresa están:",
    options: ["Permitidas solo en elecciones presidenciales", "Permitidas si el Directorio las firma", "Totalmente prohibidas por política de neutralidad", "Permitidas si son de bajo monto"],
    correctAnswer: 2 // Respuesta C
  }
];
