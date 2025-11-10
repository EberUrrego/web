import pool from "../database/conexion.js";

export const solicitarPrestamo = async (req, res) => {
  try {
    const { cuenta_id, monto, plazo_meses } = req.body;
    if (!cuenta_id || !monto || !plazo_meses) {
      return res.status(400).json({ success: false, message: "Datos incompletos" });
    }

    // 1) Insertar préstamo
    await pool.query(
      "INSERT INTO prestamos (cuenta_id, monto, plazo_meses, saldo_pendiente) VALUES (?, ?, ?, ?)",
      [cuenta_id, monto, plazo_meses, monto]
    );

    // 2) Aumentar saldo del usuario con el monto del préstamo
    await pool.query(
      "UPDATE usuarios SET saldo = saldo + ? WHERE numero_cuenta = ?",
      [monto, cuenta_id]
    );

    // 3) Registrar transacción (opcional pero útil)
    await pool.query(
      "INSERT INTO transacciones (cuenta_id, tipo, monto, fecha) VALUES (?, ?, ?, NOW())",
      [cuenta_id, 'prestamo', monto]
    );

    res.json({ success: true, message: "Préstamo otorgado y abonado a la cuenta" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error al solicitar préstamo" });
  }
};

export const getPrestamosPorCuenta = async (req, res) => {
  try {
    const { cuenta_id } = req.params;
    const [rows] = await pool.query(
      "SELECT id, monto, plazo_meses, tasa, saldo_pendiente, estado, fecha FROM prestamos WHERE cuenta_id = ? ORDER BY fecha DESC",
      [cuenta_id]
    );
    res.json({ success: true, prestamos: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error al obtener préstamos" });
  }
};

export const getTotalDeuda = async (req, res) => {
  try {
    const { cuenta_id } = req.params;
    const [rows] = await pool.query(
      "SELECT COALESCE(SUM(saldo_pendiente),0) AS total_deuda FROM prestamos WHERE cuenta_id = ? AND estado = 'activo'",
      [cuenta_id]
    );
    res.json({ success: true, total_deuda: rows[0].total_deuda });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error al calcular total de deuda" });
  }
};
