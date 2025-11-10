import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Cuentas.css";

function Cuentas() {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = location.state?.nombreUsuario;
  const [cuenta, setCuenta] = useState(null);

  useEffect(() => {
    if (usuario) {
      axios
        .get(`http://localhost:3000/api/usuarios/${usuario.numero_cuenta}`)
        .then((res) => setCuenta(res.data.cuenta))
        .catch((err) => console.error("Error al cargar la cuenta:", err));
    }
  }, [usuario]);

  if (!usuario) {
    navigate("/");
    return null;
  }

  return (
    <div id="cuentasContainer">
      <h1>Detalles de la Cuenta</h1>

      {cuenta ? (
        <div id="cuentaCard">
          <p><strong>Nombre:</strong> {cuenta.nombre}</p>
          <p><strong>Número de cuenta:</strong> {cuenta.numero_cuenta}</p>
          <p><strong>Saldo actual:</strong> ${cuenta.saldo}</p>
          <p><strong>Tipo:</strong> {cuenta.tipo || "No especificado"}</p>
        </div>
      ) : (
        <p>Cargando datos de la cuenta...</p>
      )}

      <button id="volverBtn" onClick={() => navigate("/dashboard", { state: { nombreUsuario: usuario } })}>
        Volver al Dashboard
      </button>
    </div>
  );
}

export default Cuentas;
