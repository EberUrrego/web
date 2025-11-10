import pool from "../database/conexion.js";

export const getReporteCuenta = async (req, res) => {
  try {
    const { cuenta_id } = req.params;

    // Totales de ingresos y egresos
    const [totales] = await pool.query(
      `
      SELECT
        COALESCE(SUM(CASE WHEN tipo IN ('deposito','prestamo') THEN monto END),0) AS ingresos,
        COALESCE(SUM(CASE WHEN tipo IN ('retiro','transferencia_salida') THEN monto END),0) AS egresos
      FROM transacciones
      WHERE cuenta_id = ?
      `,
      [cuenta_id]
    );

    // Deuda pendiente (préstamos activos)
    const [deuda] = await pool.query(
      `
      SELECT COALESCE(SUM(saldo_pendiente),0) AS deuda_pendiente
      FROM prestamos
      WHERE cuenta_id = ? AND estado = 'activo'
      `,
      [cuenta_id]
    );

    // Historial de transacciones (últimas 20)
    const [historial] = await pool.query(
      `
      SELECT id, tipo, monto, fecha
      FROM transacciones
      WHERE cuenta_id = ?
      ORDER BY fecha DESC
      LIMIT 20
      `,
      [cuenta_id]
    );

    // Préstamos activos (detalle)
    const [prestamosActivos] = await pool.query(
      `
      SELECT id, monto, plazo_meses, tasa, saldo_pendiente, estado, fecha
      FROM prestamos
      WHERE cuenta_id = ? AND estado = 'activo'
      ORDER BY fecha DESC
      `,
      [cuenta_id]
    );

    // (Opcional) Resumen mensual simple: ingresos/egresos por mes
    const [mensual] = await pool.query(
      `
      SELECT
        DATE_FORMAT(fecha, '%Y-%m') AS mes,
        COALESCE(SUM(CASE WHEN tipo IN ('deposito','prestamo') THEN monto END),0) AS ingresos,
        COALESCE(SUM(CASE WHEN tipo IN ('retiro','transferencia_salida') THEN monto END),0) AS egresos
      FROM transacciones
      WHERE cuenta_id = ?
      GROUP BY DATE_FORMAT(fecha, '%Y-%m')
      ORDER BY mes DESC
      `,
      [cuenta_id]
    );

    res.json({
      success: true,
      ingresos: Number(totales[0].ingresos || 0),
      egresos: Number(totales[0].egresos || 0),
      deuda_pendiente: Number(deuda[0].deuda_pendiente || 0),
      historialTransacciones: historial,
      prestamosActivos,
      resumenMensual: mensual
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error al generar reportes" });
  }
};
