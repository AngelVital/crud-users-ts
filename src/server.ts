import express from 'express';
import { globalAuth } from './middleware/authMiddleware';
import userRoutes from './routes/users';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Middleware de autorización global
app.use(globalAuth);

// Rutas de usuarios
app.use('/users', userRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
