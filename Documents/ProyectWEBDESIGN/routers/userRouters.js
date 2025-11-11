// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController'); // Importa el controlador

// Define la ruta GET /api/users
router.get('/', userController.getAllUsers);

// Define la ruta POST /api/users
router.post('/', userController.createUser);

module.exports = router;