/**
 * Modelo de información de contacto de Optima 360.
 */

const contact = {
  phone: '+57 601 745 8823',
  whatsapp: '+57 315 402 6671',
  email: 'contacto@optima360.co',
  address: 'Carrera 13 # 93-40, Oficina 502, Bogotá, Colombia',
  hours: 'Lunes a viernes, 8:00 a. m. – 6:00 p. m.',
  social: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/optima360' },
    { name: 'Instagram', url: 'https://www.instagram.com/optima360co' },
    { name: 'X', url: 'https://x.com/optima360co' },
  ],
};

function getContact() {
  return contact;
}

module.exports = {
  contact,
  getContact,
};
