// src/app.js
import express from 'express';
import cors from 'cors';
import authRutas from './rutas/auth.rutas.js';
import usuariosRutas from './rutas/usuarios.rutas.js';
import transaccionesRutas from './rutas/transacciones.rutas.js';
import prestamosRutas from './rutas/prestamos.rutas.js';
import reportesRutas from './rutas/reportes.rutas.js';

const app = express();

app.use(cors()); // permite peticiones desde React
app.use(express.json()); // parsea JSON

// rutas base (versión simple)
app.use('/api/auth', authRutas);
app.use('/api/usuarios', usuariosRutas);
app.use('/api/transacciones', transaccionesRutas);
app.use('/api/prestamos', prestamosRutas);
app.use('/api/reportes', reportesRutas);

app.get('/', (req, res) => {
  res.json({ message: 'API Banca Estebanquito - OK' });
});

export default app;
