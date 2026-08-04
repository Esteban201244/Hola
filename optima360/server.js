const path = require('path');
const express = require('express');
const webRoutes = require('./routes/web.routes');
const { getContact } = require('./models/contact.model');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', webRoutes);

app.use((req, res) => {
  res.status(404).render('404', {
    pageTitle: 'Página no encontrada — Optima 360',
    metaDescription: 'La página que buscas no existe o fue movida.',
    requestedPath: req.originalUrl,
    contact: getContact(),
  });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Optima 360 escuchando en http://localhost:${PORT}`);
  });
}

module.exports = app;
