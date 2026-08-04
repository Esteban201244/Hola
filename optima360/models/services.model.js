/**
 * Modelo de servicios de Optima 360.
 * Cada servicio se identifica por un slug único, usado en la ruta /servicios/:slug
 * y consumido por una única plantilla dinámica (views/service.ejs).
 */

const services = [
  {
    slug: 'planeacion-estrategica',
    shortTitle: 'Planeación Estratégica',
    title: 'Planeación Estratégica',
    tagline: 'Rutas de crecimiento con metas trazables, no solo aspiraciones',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>',
    summary:
      'Convertimos la visión directiva en un mapa de decisiones concreto: qué negocios priorizar, qué capacidades construir y cómo medir el avance trimestre a trimestre.',
    intro: [
      'Trabajamos con la junta directiva y el equipo gerencial para traducir la ambición de largo plazo en un plan que sobrevive al primer trimestre difícil. No entregamos un documento de 80 páginas para archivar: entregamos un tablero de decisiones con dueños, plazos y umbrales de alerta.',
      'El proceso combina análisis externo (mercado, competencia, regulación) con un diagnóstico honesto de la capacidad interna real, para evitar planes que se ven bien en una presentación pero chocan contra la operación del día 30.',
    ],
    benefits: [
      {
        title: 'Prioridades con números detrás',
        description:
          'Cada iniciativa estratégica queda ligada a una hipótesis de impacto financiero validada, no a una intuición del comité.',
      },
      {
        title: 'Menos iniciativas, mejor ejecutadas',
        description:
          'Ayudamos a recortar portafolios de 20-30 iniciativas dispersas a un grupo manejable con seguimiento real.',
      },
      {
        title: 'Revisión trimestral incorporada',
        description:
          'El plan incluye puntos de control cada 13 semanas para ajustar rumbo sin esperar al cierre anual.',
      },
    ],
    process: [
      {
        title: 'Diagnóstico externo e interno',
        description: 'Análisis de mercado, competidores y capacidades propias en un lapso de 3 a 4 semanas.',
      },
      {
        title: 'Definición de apuestas estratégicas',
        description: 'Talleres con el equipo directivo para priorizar entre 4 y 6 apuestas de alto impacto.',
      },
      {
        title: 'Construcción del mapa de ejecución',
        description: 'Se traduce cada apuesta en iniciativas con responsable, presupuesto estimado e indicador líder.',
      },
      {
        title: 'Instalación del ritmo de seguimiento',
        description: 'Se define el cadenciamiento de comités de revisión y los criterios para redirigir recursos.',
      },
    ],
  },
  {
    slug: 'transformacion-cultural',
    shortTitle: 'Transformación Cultural',
    title: 'Transformación Cultural',
    tagline: 'Cambios de comportamiento que se sostienen después de que el consultor se va',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c4.97 0 9-3.5 9-8s-4.03-8-9-8-9 3.5-9 8c0 1.8.62 3.46 1.68 4.8L3 21l4.5-1.2C8.9 20.5 10.4 21 12 21Z"/></svg>',
    summary:
      'Intervenimos el sistema de creencias, hábitos de liderazgo e incentivos que sostienen (o frenan) la estrategia, con evidencia medible de cambio de comportamiento.',
    intro: [
      'La mayoría de los procesos de cambio cultural fallan porque se quedan en talleres inspiradores sin conexión con las decisiones diarias: cómo se asignan bonos, qué comportamientos se premian en las reuniones de comité, qué se calla en una evaluación de desempeño.',
      'Nuestro enfoque parte de un diagnóstico cuantitativo de la cultura actual —no una encuesta genérica de clima— y diseña intervenciones específicas sobre los rituales de gestión que más influyen en el comportamiento cotidiano.',
    ],
    benefits: [
      {
        title: 'Diagnóstico basado en comportamiento, no en opinión',
        description: 'Medimos brechas entre la cultura declarada y la cultura que realmente opera en el día a día.',
      },
      {
        title: 'Liderazgo como palanca principal',
        description: 'El 70% del esfuerzo se concentra en los primeros dos niveles de liderazgo, donde se replica el comportamiento.',
      },
      {
        title: 'Indicadores de adopción, no solo de satisfacción',
        description: 'Se hace seguimiento a comportamientos observables, no únicamente a percepción en encuestas.',
      },
    ],
    process: [
      {
        title: 'Diagnóstico de brechas culturales',
        description: 'Entrevistas, observación de rituales de gestión y contraste con la cultura declarada.',
      },
      {
        title: 'Diseño de la cultura objetivo',
        description: 'Se definen 3 a 5 comportamientos clave que deben cambiar, con evidencia de qué los sostiene hoy.',
      },
      {
        title: 'Intervención en rituales de liderazgo',
        description: 'Rediseño de comités, evaluaciones y espacios de reconocimiento para reforzar el comportamiento buscado.',
      },
      {
        title: 'Medición de adopción a 6 y 12 meses',
        description: 'Seguimiento cuantitativo del cambio real en el comportamiento observado en la operación.',
      },
    ],
  },
  {
    slug: 'calidad',
    shortTitle: 'Gestión de Calidad',
    title: 'Gestión de Calidad',
    tagline: 'Sistemas de calidad que reducen reprocesos, no solo certificados en la pared',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 12 2 2 4-4"/><path d="M12 3c2.5 1.6 4.8 2 7 1.5.6 5-.4 11-7 15.5C5.4 15.5 4.4 9.5 5 4.5c2.2.5 4.5.1 7-1.5Z"/></svg>',
    summary:
      'Diseñamos e implementamos sistemas de gestión de calidad alineados a ISO 9001 y a los requisitos particulares del sector, enfocados en reducir el costo real de no calidad.',
    intro: [
      'Un sistema de calidad que solo existe para pasar la auditoría anual es costo puro. Diseñamos los sistemas para que generen valor operativo: menos reprocesos, menos devoluciones, menos tiempo corrigiendo errores que se pudieron prevenir.',
      'Partimos de medir el costo de no calidad actual (reprocesos, garantías, quejas, tiempo de corrección) para dimensionar el retorno esperado antes de rediseñar cualquier proceso o documento.',
    ],
    benefits: [
      {
        title: 'Costo de no calidad cuantificado',
        description: 'Se establece una línea base en pesos del costo actual de fallas, para medir el retorno real de la intervención.',
      },
      {
        title: 'Documentación que se usa, no que se archiva',
        description: 'Procedimientos escritos por quienes ejecutan el trabajo, validados en piso antes de publicarse.',
      },
      {
        title: 'Preparación para certificación sin fricción',
        description: 'El sistema queda listo para auditoría de certificación ISO 9001 como consecuencia del trabajo, no como objetivo único.',
      },
    ],
    process: [
      {
        title: 'Línea base de costo de no calidad',
        description: 'Medición de reprocesos, devoluciones y quejas de los últimos 12 meses.',
      },
      {
        title: 'Mapeo de procesos críticos',
        description: 'Identificación de los puntos donde se originan la mayoría de las fallas detectadas.',
      },
      {
        title: 'Rediseño e implementación',
        description: 'Ajuste de procedimientos, controles y puntos de verificación con los equipos operativos.',
      },
      {
        title: 'Auditoría interna y cierre de brechas',
        description: 'Simulacro de auditoría antes de la certificación externa, con plan de acción sobre hallazgos.',
      },
    ],
  },
  {
    slug: 'estructuracion',
    shortTitle: 'Estructuración Organizacional',
    title: 'Estructuración Organizacional',
    tagline: 'Estructuras diseñadas para la estrategia de hoy, no heredadas de hace ocho años',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="4" rx="1"/><rect x="3" y="17" width="6" height="4" rx="1"/><rect x="15" y="17" width="6" height="4" rx="1"/><path d="M12 7v6M6 17v-4h12v4"/></svg>',
    summary:
      'Rediseñamos organigramas, niveles de reporte y perfiles de cargo para que la estructura formal soporte la estrategia real, no la inercia histórica.',
    intro: [
      'Muchas estructuras organizacionales reflejan negociaciones de poder de hace años, no las prioridades del negocio hoy. Esto genera comités duplicados, decisiones que tardan semanas en tomarse y cargos con responsabilidades que nadie recuerda por qué existen.',
      'Rediseñamos la estructura a partir de los procesos de decisión críticos: quién decide qué, con qué información y en qué plazo, y luego se ajusta el organigrama para soportar ese flujo.',
    ],
    benefits: [
      {
        title: 'Menos niveles de aprobación innecesarios',
        description: 'Reducimos cadenas de firma que hoy toman semanas para decisiones que podrían tomar días.',
      },
      {
        title: 'Perfiles de cargo con criterios claros',
        description: 'Cada posición queda con responsabilidades, indicadores y requisitos verificables, no descripciones genéricas.',
      },
      {
        title: 'Plan de transición sin parálisis operativa',
        description: 'La migración a la nueva estructura se hace por fases para no detener la operación mientras cambia el organigrama.',
      },
    ],
    process: [
      {
        title: 'Mapeo de decisiones críticas',
        description: 'Se identifica quién decide realmente hoy y dónde se generan los cuellos de botella de aprobación.',
      },
      {
        title: 'Diseño de la estructura objetivo',
        description: 'Propuesta de organigrama, niveles y comités alineados a los procesos de decisión priorizados.',
      },
      {
        title: 'Definición de perfiles de cargo',
        description: 'Documentación de responsabilidades, indicadores y requisitos por cada posición nueva o ajustada.',
      },
      {
        title: 'Plan de transición',
        description: 'Cronograma de migración por fases, con comunicación y gestión del cambio para cada área afectada.',
      },
    ],
  },
  {
    slug: 'experiencia',
    shortTitle: 'Experiencia del Cliente',
    title: 'Experiencia del Cliente',
    tagline: 'Cerrar la brecha entre lo que la marca promete y lo que el cliente realmente vive',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.3 0-2.5-.28-3.6-.78L3 21l1.8-5.4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    summary:
      'Mapeamos el recorrido real del cliente, con datos, para cerrar las brechas entre la promesa de marca y el servicio efectivamente entregado en cada punto de contacto.',
    intro: [
      'Casi toda organización tiene un mapa de experiencia de cliente diseñado en un taller, y una realidad operativa que se le parece poco. Empezamos por levantar el recorrido real: tiempos de espera, número de contactos para resolver un caso, motivos de queja recurrentes.',
      'A partir de ahí se priorizan las intervenciones donde el costo de arreglarlas es razonable y el impacto en satisfacción o retención es alto, evitando rediseños costosos de baja prioridad.',
    ],
    benefits: [
      {
        title: 'Mapa de recorrido basado en datos operativos',
        description: 'Se construye con tickets, tiempos reales y grabaciones de servicio, no solo con percepción de los equipos.',
      },
      {
        title: 'Priorización por impacto y esfuerzo',
        description: 'Cada punto de fricción se ordena según impacto en satisfacción versus costo de corrección.',
      },
      {
        title: 'Indicadores de experiencia con dueño asignado',
        description: 'Cada momento crítico del recorrido queda con un responsable operativo y una meta medible.',
      },
    ],
    process: [
      {
        title: 'Levantamiento del recorrido real',
        description: 'Análisis de datos de servicio, quejas y tiempos de atención de los últimos 6 a 12 meses.',
      },
      {
        title: 'Identificación de momentos críticos',
        description: 'Se determinan los puntos de contacto con mayor impacto en satisfacción y en costo de servir.',
      },
      {
        title: 'Diseño de intervenciones priorizadas',
        description: 'Rediseño de los momentos críticos con criterios de impacto versus esfuerzo de implementación.',
      },
      {
        title: 'Implementación y medición',
        description: 'Puesta en marcha por oleadas con medición de satisfacción y costo de servir antes y después.',
      },
    ],
  },
  {
    slug: 'proyectos',
    shortTitle: 'Gestión de Proyectos',
    title: 'Gestión de Proyectos',
    tagline: 'Portafolios de proyectos con visibilidad real de avance, riesgo y consumo de presupuesto',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V6a2 2 0 0 1 2-2h6l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 13h6M9 16.5h4"/></svg>',
    summary:
      'Instalamos oficinas de proyectos (PMO) y metodologías de seguimiento que dan visibilidad real de avance, riesgo y consumo de presupuesto a la alta dirección.',
    intro: [
      'El problema recurrente no es la falta de metodología: es que los reportes de proyecto llegan tarde, maquillados o sin conexión con el presupuesto real ejecutado. Diseñamos el sistema de seguimiento para que la alerta temprana llegue antes de que el atraso sea irreversible.',
      'Trabajamos tanto con metodologías tradicionales como ágiles según la naturaleza del portafolio, priorizando siempre la trazabilidad de decisiones y el control de alcance sobre el formalismo metodológico.',
    ],
    benefits: [
      {
        title: 'Alerta temprana de desviaciones',
        description: 'El sistema de seguimiento identifica atrasos y sobrecostos con semanas de anticipación, no al cierre del hito.',
      },
      {
        title: 'Portafolio priorizado por valor y riesgo',
        description: 'Los proyectos se ordenan según su aporte estratégico real, no según quién los pidió primero.',
      },
      {
        title: 'PMO con autoridad real de escalamiento',
        description: 'La oficina de proyectos queda con mandato para escalar riesgos directamente a los patrocinadores.',
      },
    ],
    process: [
      {
        title: 'Diagnóstico del portafolio actual',
        description: 'Inventario de proyectos activos, presupuesto comprometido y estado real de avance.',
      },
      {
        title: 'Diseño de la metodología de seguimiento',
        description: 'Definición de indicadores, frecuencia de reporte y umbrales de alerta por tipo de proyecto.',
      },
      {
        title: 'Instalación de la PMO',
        description: 'Conformación del equipo de gestión de proyectos y su mandato de escalamiento ante desviaciones.',
      },
      {
        title: 'Acompañamiento a los primeros ciclos',
        description: 'Soporte directo durante los primeros 3 ciclos de reporte para calibrar el sistema.',
      },
    ],
  },
  {
    slug: 'procesos',
    shortTitle: 'Optimización de Procesos',
    title: 'Optimización de Procesos',
    tagline: 'Eliminar pasos que no agregan valor antes de automatizar cualquier cosa',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2.1 21 6l-4 3.9M3 12.6v-1a4 4 0 0 1 4-4h13.4M7 21.9 3 18l4-3.9M21 11.4v1a4 4 0 0 1-4 4H3.6"/></svg>',
    summary:
      'Levantamos y rediseñamos procesos punta a punta para eliminar pasos que no agregan valor, reducir tiempos de ciclo y dejar una base sólida antes de automatizar.',
    intro: [
      'Automatizar un proceso ineficiente solo produce ineficiencia más rápido. Antes de proponer cualquier herramienta, levantamos el proceso tal como opera hoy —con sus atajos informales y cuellos de botella reales— y lo comparamos contra el proceso que debería existir.',
      'El resultado es un rediseño con pasos eliminados, tiempos de ciclo reducidos y, cuando aplica, una recomendación concreta de qué automatizar primero según el retorno esperado.',
    ],
    benefits: [
      {
        title: 'Reducción medible del tiempo de ciclo',
        description: 'Los rediseños se validan contra el tiempo de ciclo actual, no contra un diagrama teórico.',
      },
      {
        title: 'Pasos eliminados, no solo digitalizados',
        description: 'Priorizamos quitar actividades sin valor antes de proponer cualquier automatización.',
      },
      {
        title: 'Hoja de ruta de automatización priorizada',
        description: 'Cuando aplica, se entrega un orden de automatización según impacto y complejidad de implementación.',
      },
    ],
    process: [
      {
        title: 'Levantamiento del proceso actual',
        description: 'Observación directa en piso y entrevistas para documentar el proceso real, no el manual vigente.',
      },
      {
        title: 'Identificación de pasos sin valor',
        description: 'Análisis de cada actividad para determinar si agrega valor al cliente final o al negocio.',
      },
      {
        title: 'Rediseño del proceso objetivo',
        description: 'Nuevo flujo con roles, tiempos objetivo y puntos de control definidos.',
      },
      {
        title: 'Implementación y ajuste fino',
        description: 'Puesta en marcha acompañada con ajustes durante las primeras semanas de operación.',
      },
    ],
  },
  {
    slug: 'riesgo',
    shortTitle: 'Gestión de Riesgo',
    title: 'Gestión de Riesgo',
    tagline: 'Matrices de riesgo que se actualizan con la operación, no una vez al año',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 7.5v4.8c0 5 3.6 8.6 9 9.7 5.4-1.1 9-4.7 9-9.7V7.5L12 3Z"/><path d="M12 8v5M12 16h.01"/></svg>',
    summary:
      'Diseñamos sistemas de gestión de riesgo operativo, financiero y regulatorio que se integran a la operación diaria en lugar de vivir en un documento de cumplimiento.',
    intro: [
      'La mayoría de matrices de riesgo se actualizan una vez al año para una auditoría y se olvidan el resto del tiempo. Diseñamos el sistema para que los dueños de proceso actualicen el riesgo como parte de su gestión mensual, con indicadores que disparan alertas automáticas.',
      'El enfoque cubre riesgo operativo, financiero y regulatorio, priorizando siempre los riesgos con mayor probabilidad de materializarse en los próximos 12 meses sobre los teóricamente más severos pero improbables.',
    ],
    benefits: [
      {
        title: 'Matriz viva, no de auditoría anual',
        description: 'El riesgo se actualiza mensualmente por los dueños de proceso, integrado a su gestión regular.',
      },
      {
        title: 'Priorización por probabilidad real',
        description: 'Se enfoca el esfuerzo en los riesgos con mayor probabilidad de ocurrencia en el corto plazo.',
      },
      {
        title: 'Planes de mitigación con responsable y plazo',
        description: 'Cada riesgo relevante queda con una acción de mitigación concreta, no solo identificada.',
      },
    ],
    process: [
      {
        title: 'Identificación de riesgos por área',
        description: 'Talleres con cada área para levantar riesgos operativos, financieros y regulatorios relevantes.',
      },
      {
        title: 'Valoración de probabilidad e impacto',
        description: 'Cuantificación de cada riesgo según datos históricos disponibles, no solo percepción.',
      },
      {
        title: 'Diseño de planes de mitigación',
        description: 'Definición de acciones concretas, responsables y plazos para los riesgos priorizados.',
      },
      {
        title: 'Instalación del ritmo de actualización',
        description: 'Se define la cadencia mensual de actualización y el mecanismo de alerta ante cambios relevantes.',
      },
    ],
  },
  {
    slug: 'salud',
    shortTitle: 'Salud Organizacional',
    title: 'Salud Organizacional',
    tagline: 'Diagnóstico integral de qué tan lista está la organización para ejecutar su estrategia',
    icon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.6c0 4.5-4.4 8.2-8.8 11.4C7.6 16.8 3.2 13.1 3.2 8.6a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z"/><path d="M8 10.5h2l1-2 2 4 1-2h2"/></svg>',
    summary:
      'Evaluamos de forma integral la capacidad real de la organización para ejecutar su estrategia: liderazgo, alineación, procesos y cultura, en un solo diagnóstico.',
    intro: [
      'Antes de recomendar una intervención puntual, medimos la salud organizacional en conjunto: qué tan alineado está el liderazgo, qué tan claros son los roles, qué tan bien fluye la información entre áreas y qué tanto la cultura sostiene o frena la ejecución.',
      'El diagnóstico funciona como punto de entrada para decidir qué otro servicio de Optima 360 tiene mayor prioridad, o como chequeo periódico independiente para juntas directivas que buscan una mirada externa objetiva.',
    ],
    benefits: [
      {
        title: 'Diagnóstico comparable en el tiempo',
        description: 'La metodología permite repetir la medición cada 12 a 18 meses y comparar la evolución real.',
      },
      {
        title: 'Mirada integral, no fragmentada por área',
        description: 'Se evalúan liderazgo, procesos y cultura como un solo sistema interdependiente.',
      },
      {
        title: 'Ruta de priorización para la junta directiva',
        description: 'El resultado incluye una recomendación clara de qué intervenir primero y por qué.',
      },
    ],
    process: [
      {
        title: 'Recolección de evidencia',
        description: 'Encuestas estructuradas, entrevistas a liderazgo y revisión de indicadores de gestión existentes.',
      },
      {
        title: 'Evaluación por dimensiones',
        description: 'Análisis de liderazgo, alineación estratégica, procesos y cultura de forma independiente.',
      },
      {
        title: 'Síntesis integral',
        description: 'Se consolida un puntaje y diagnóstico único que conecta las cuatro dimensiones evaluadas.',
      },
      {
        title: 'Presentación de la ruta de priorización',
        description: 'Sesión con la junta directiva para presentar hallazgos y la secuencia recomendada de intervención.',
      },
    ],
  },
];

function getAllServices() {
  return services;
}

function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug);
}

module.exports = {
  services,
  getAllServices,
  getServiceBySlug,
};
