const { getServiceBySlug, getAllServices } = require('../models/services.model');
const { getContact } = require('../models/contact.model');

function renderService(req, res, next) {
  const { slug } = req.params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return next();
  }

  res.render('service', {
    pageTitle: `${service.title} — Optima 360`,
    metaDescription: service.summary,
    service,
    otherServices: getAllServices().filter((item) => item.slug !== slug),
    contact: getContact(),
  });
}

module.exports = { renderService };
