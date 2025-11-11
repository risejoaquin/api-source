
const User = require('../models/userModel');


exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
};

// Ejemplo: Crear un usuario
exports.createUser = async (req, res) => {
    // (Aquí iría la lógica para crear un usuario)
};