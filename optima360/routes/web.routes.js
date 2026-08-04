const { Router } = require('express');
const { renderHome } = require('../controllers/home.controller');
const { renderService } = require('../controllers/service.controller');

const router = Router();

router.get('/', renderHome);
router.get('/servicios/:slug', renderService);

module.exports = router;
