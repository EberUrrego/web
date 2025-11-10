import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Prestamos.css";

function Prestamos() {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = location.state?.nombreUsuario;

  const [monto, setMonto] = useState("");
  const [plazo, setPlazo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [prestamos, setPrestamos] = useState([]);
  const [totalDeuda, setTotalDeuda] = useState(0);

  if (!usuario) { navigate("/"); return null; }

  const cargarPrestamos = async () => {
    const { numero_cuenta } = usuario;
    const [a, b] = await Promise.all([
      axios.get(`http://localhost:3000/api/prestamos/${numero_cuenta}`),
      axios.get(`http://localhost:3000/api/prestamos/${numero_cuenta}/total`)
    ]);
    setPrestamos(a.data.prestamos || []);
    setTotalDeuda(b.data.total_deuda || 0);
  };

  useEffect(() => { cargarPrestamos(); }, []);

  const solicitar = async () => {
    if (!monto || !plazo) {
      alert("Ingresa el monto y el plazo en meses");
      return;
    }
    try {
      const res = await axios.post("http://localhost:3000/api/prestamos", {
        cuenta_id: usuario.numero_cuenta,
        monto: parseFloat(monto),
        plazo_meses: parseInt(plazo, 10),
      });
      setMensaje(res.data.message || "Préstamo registrado");
      setMonto(""); setPlazo("");
      await cargarPrestamos(); // refrescar lista y total
    } catch (e) {
      console.error(e);
      setMensaje("Error al solicitar préstamo");
    }
  };

  return (
    <div id="prestamosContainer">
      <h1>Préstamos</h1>

      <div id="solicitudBox">
        <label>Monto</label>
        <input type="number" value={monto} onChange={(e)=>setMonto(e.target.value)} placeholder="Ej: 3000" />
        <label>Plazo (meses)</label>
        <input type="number" value={plazo} onChange={(e)=>setPlazo(e.target.value)} placeholder="Ej: 12" />
        <button onClick={solicitar}>Solicitar préstamo</button>
        {mensaje && <p className="msg">{mensaje}</p>}
      </div>

      <div id="deudaBox">
        <h2>Deuda total: ${totalDeuda}</h2>
        <h3>Mis préstamos</h3>
        {prestamos.length === 0 ? (
          <p>No tienes préstamos</p>
        ) : (
          <ul>
            {prestamos.map(p => (
              <li key={p.id}>
                #{p.id} — ${p.monto} — plazo {p.plazo_meses}m — pendiente ${p.saldo_pendiente} — {p.estado} — {new Date(p.fecha).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        id="volverBtn"
        onClick={() => navigate("/dashboard", { state: { nombreUsuario: usuario, forceReload: Date.now() } })}
      >
        Volver al Dashboard
      </button>
    </div>
  );
}
export default Prestamos;
