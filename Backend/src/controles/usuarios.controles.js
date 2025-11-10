import pool from "../database/conexion.js";

export const getUsuarioPorCuenta = async (req, res) => {
  try {
    const { numero_cuenta } = req.params;
    const [rows] = await pool.query(
      "SELECT nombre, numero_cuenta, saldo, tipo FROM usuarios WHERE numero_cuenta = ?",
      [numero_cuenta]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Cuenta no encontrada" });
    }

    res.json({ success: true, cuenta: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error al obtener la cuenta" });
  }
};
