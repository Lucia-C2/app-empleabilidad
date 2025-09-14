const CV = require('../models/cv');

// Lógica para crear un nuevo CV
const createCV = async (req, res) => {
    try {
        const newCV = new CV(req.body);
        await newCV.save();
        res.status(201).json({ message: 'CV creado con éxito', cv: newCV });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el CV', error: error.message });
    }
};

module.exports = {
    createCV
    // Aquí irán las funciones para obtener, actualizar y eliminar
};