import { Router } from "express";
import { solicitarPrestamo, getPrestamosPorCuenta, getTotalDeuda } from "../controles/prestamos.controles.js";

const router = Router();

router.post("/", solicitarPrestamo);              // crear préstamo
router.get("/:cuenta_id", getPrestamosPorCuenta); // listar préstamos de la cuenta
router.get("/:cuenta_id/total", getTotalDeuda);   // total de deuda

export default router;
