const express = require('express');
console.log("Servidor iniciando...");

const app = express();

app.use(express.json());

// Importar rutas
const tareasroutes = require('./routes/tareas');

// Usar rutas de autenticación
app.use('/api/auth', tareasroutes);

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});