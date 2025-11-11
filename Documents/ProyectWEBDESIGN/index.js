const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // 1. Importa la conexión a la DB

// Cargar variables de entorno (del .env)
dotenv.config();

// Ejecutar la conexión a la base de datos
connectDB();

// Inicializar la aplicación de Express
const app = express();

// Middleware para que Express entienda JSON
// (Esto es necesario para que req.body funcione en tus controladores)
app.use(express.json());

// --- Definir Rutas ---
// 2. Le dice a Express que use tus rutas
// Cualquier petición a /api/users será manejada por userRouters
app.use('/api/users', require('./routers/userRouters'));

// Definir el puerto
const PORT = process.env.PORT || 3000;

// 3. Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT} 🚀`);
});