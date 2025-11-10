import pool from "../database/conexion.js";

export const loginUsuario = async (req, res) => {
  const { usuario, contraseña } = req.body;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE nombre = ? AND contraseña = ?",
      [usuario, contraseña]
    );

    if (rows.length > 0) {
      res.json({ success: true, usuario: rows[0] });
    } else {
      res.json({ success: false, message: "Credenciales incorrectas" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error en el servidor" });
  }
};

export const registrarUsuario = async (req, res) => {
  const { nombre, contraseña, numero_cuenta, saldo } = req.body;

  try {
    // validar que no exista otro usuario con el mismo nombre o cuenta
    const [existe] = await pool.query(
      "SELECT * FROM usuarios WHERE nombre = ? OR numero_cuenta = ?",
      [nombre, numero_cuenta]
    );

    if (existe.length > 0) {
      return res.json({ success: false, message: "Usuario o cuenta ya existen" });
    }

    // insertar usuario nuevo
    await pool.query(
      "INSERT INTO usuarios (nombre, contraseña, numero_cuenta, saldo) VALUES (?, ?, ?, ?)",
      [nombre, contraseña, numero_cuenta, saldo || 0]
    );

    res.json({ success: true, message: "Usuario registrado con éxito" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error al registrar usuario" });
  }
};
