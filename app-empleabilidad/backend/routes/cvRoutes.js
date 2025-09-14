const express = require('express');
const router = express.Router();
const cvController = require('../controllers/cvController');

// Ruta para crear un nuevo CV
router.post('/create', cvController.createCV);

module.exports = router;