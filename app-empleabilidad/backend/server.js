// Importa las librerías necesarias
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const dbURL = 'mongodb://localhost:27017/app-empleabilidad';

mongoose.connect(dbURL)
  .then(() => console.log('Conectado a la base de datos de MongoDB'))
  .catch(err => console.error('Error al conectar a la base de datos', err));

// Importa las rutas del CV
const cvRoutes = require('./routes/cvRoutes');

// Usa las rutas en tu aplicación
app.use('/api/cv', cvRoutes); // Todas las rutas definidas en cvRoutes comenzarán con /api/cv

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});