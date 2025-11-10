// src/routes/transacciones.routes.js
import { Router } from 'express';
import { crearTransaccion, getTransaccionesPorCuenta } from '../controles/transacciones.controles.js';

const router = Router();

router.post('/', crearTransaccion);
router.get('/:cuenta', getTransaccionesPorCuenta);

export default router;
