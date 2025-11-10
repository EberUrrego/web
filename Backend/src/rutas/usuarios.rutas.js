import { Router } from "express";
import { getUsuarioPorCuenta } from "../controles/usuarios.controles.js";

const router = Router();

// Obtener datos de una cuenta específica
router.get("/:numero_cuenta", getUsuarioPorCuenta);

export default router;
