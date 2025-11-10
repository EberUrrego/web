import pool from '../database/conexion.js';

export const crearTransaccion = async (req, res) => {
  try {
    const { cuenta_id, tipo, monto } = req.body;
    const fecha = new Date();

    // insertar transacción
    await pool.query('INSERT INTO transacciones (cuenta_id, tipo, monto, fecha) VALUES (?, ?, ?, ?)', [
      cuenta_id,
      tipo,
      monto,
      fecha
    ]);

    // actualizar saldo en usuarios (si tipo es deposito +, retiro - , transferencia depende)
    if (tipo === 'deposito') {
      await pool.query('UPDATE usuarios SET saldo = saldo + ? WHERE numero_cuenta = ?', [monto, cuenta_id]);
    } else if (tipo === 'retiro') {
      await pool.query('UPDATE usuarios SET saldo = saldo - ? WHERE numero_cuenta = ?', [monto, cuenta_id]);
    }
    // para transferencias habría que restar a origen y sumar a destino (lógica extra)

    res.status(201).json({ message: 'Transacción registrada' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear transacción' });
  }
};

export const getTransaccionesPorCuenta = async (req, res) => {
  try {
    const { cuenta } = req.params;
    const [rows] = await pool.query('SELECT * FROM transacciones WHERE cuenta_id = ? ORDER BY fecha DESC', [cuenta]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener transacciones' });
  }
};
