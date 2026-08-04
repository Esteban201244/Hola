const { getAllServices } = require('../models/services.model');
const { getAllFaqs } = require('../models/faq.model');
const { getContact } = require('../models/contact.model');

function renderHome(req, res) {
  res.render('home', {
    pageTitle: 'Optima 360 — Consultoría en estrategia, cultura y procesos',
    metaDescription:
      'Optima 360 es una consultora especializada en planeación estratégica, transformación cultural, calidad, estructuración organizacional y gestión de riesgo.',
    services: getAllServices(),
    faqs: getAllFaqs(),
    contact: getContact(),
  });
}

module.exports = { renderHome };
