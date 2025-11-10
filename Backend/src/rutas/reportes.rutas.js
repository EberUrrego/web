import { Router } from "express";
import { getReporteCuenta } from "../controles/reportes.controles.js";

const router = Router();

// /api/reportes/:cuenta_id
router.get("/:cuenta_id", getReporteCuenta);

export default router;
