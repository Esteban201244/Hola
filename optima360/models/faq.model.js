/**
 * Modelo de preguntas frecuentes de Optima 360.
 */

const faqs = [
  {
    question: '¿En cuánto tiempo se ven resultados de una consultoría con Optima 360?',
    answer:
      'Depende del tipo de intervención. Un diagnóstico de salud organizacional o una matriz de riesgo se entregan en 4 a 6 semanas. Procesos de transformación cultural o estructuración organizacional suelen mostrar resultados medibles entre el mes 3 y el mes 6, con seguimiento hasta el mes 12.',
  },
  {
    question: '¿Trabajan solo con grandes empresas o también con pymes?',
    answer:
      'Trabajamos con organizaciones desde 40 hasta más de 3.000 colaboradores. El alcance y la metodología se ajustan al tamaño real del equipo directivo y a la complejidad de la operación, no aplicamos el mismo formato a todos los clientes.',
  },
  {
    question: '¿El equipo de Optima 360 se queda acompañando la implementación?',
    answer:
      'Sí. No entregamos solo un diagnóstico o una recomendación: acompañamos la puesta en marcha durante el periodo acordado en cada propuesta, con sesiones de seguimiento y ajuste sobre lo que efectivamente está pasando en la operación.',
  },
  {
    question: '¿Cómo miden el retorno de una consultoría de este tipo?',
    answer:
      'Cada propuesta incluye una línea base cuantitativa antes de empezar (costo de no calidad, tiempo de ciclo, rotación, lo que aplique) y se hace seguimiento contra esa línea base durante y después de la intervención.',
  },
  {
    question: '¿Pueden combinar varios servicios en un mismo proyecto?',
    answer:
      'Sí, es habitual. Por ejemplo, un diagnóstico de salud organizacional suele derivar en una intervención de estructuración o transformación cultural. Diseñamos el alcance conjunto para evitar duplicar levantamientos de información.',
  },
  {
    question: '¿Qué información necesitan de la empresa para empezar?',
    answer:
      'Para la primera reunión diagnóstica basta con el organigrama vigente, indicadores de gestión de los últimos 12 meses y disponibilidad de 2 a 3 personas clave del equipo directivo. El resto de la información se levanta durante el proceso.',
  },
];

function getAllFaqs() {
  return faqs;
}

module.exports = {
  faqs,
  getAllFaqs,
};
