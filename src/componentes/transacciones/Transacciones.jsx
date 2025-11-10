import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./Transacciones.css";

function Transacciones() {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = location.state?.nombreUsuario;

  const [tipo, setTipo] = useState("");
  const [monto, setMonto] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleTransaccion = async () => {
    if (!tipo || !monto) {
      alert("Selecciona el tipo de transacción y el monto");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/transacciones", {
        cuenta_id: usuario.numero_cuenta,
        tipo,
        monto: parseFloat(monto),
      });

      if (response.data.message) {
        setMensaje(response.data.message);
        setMonto("");
        setTipo("");
      }
    } catch (error) {
      console.error("Error al registrar transacción:", error);
      setMensaje("Error al realizar la transacción");
    }
  };

  if (!usuario) {
    navigate("/");
    return null;
  }

  return (
    <div id="transaccionesContainer">
      <h1>Transacciones Bancarias</h1>

      <div id="formTransaccion">
        <label>Tipo de transacción:</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Seleccionar...</option>
          <option value="deposito">Depósito</option>
          <option value="retiro">Retiro</option>
        </select>

        <label>Monto:</label>
        <input
          type="number"
          placeholder="Ingrese el monto"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
        />

        <button onClick={handleTransaccion}>Ejecutar</button>

        {mensaje && <p id="mensaje">{mensaje}</p>}

        <button
          id="volverBtn"
          onClick={() => navigate("/dashboard", { state: { nombreUsuario: usuario } })}
        >
          Volver al Dashboard
        </button>
      </div>
    </div>
  );
}

export default Transacciones;
