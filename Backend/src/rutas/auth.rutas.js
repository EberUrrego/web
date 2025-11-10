import { Router } from "express";
import { loginUsuario, registrarUsuario } from "../controles/auth.controles.js";

const router = Router();

router.post("/login", loginUsuario);
router.post("/register", registrarUsuario); // 👈 nueva ruta

export default router;
