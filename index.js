// Importar express
const express = require('express');

// Crear aplicación
const app = express();

// Importar rutas
const authRoutes = require('./routes/authRoutes');

app.use(express.json());

// Usar rutas
app.use('/api/auth', authRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});