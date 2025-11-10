import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Reportes.css";

function Reportes() {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = location.state?.nombreUsuario;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  if (!usuario) {
    navigate("/");
    return null;
  }

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/reportes/${usuario.numero_cuenta}`);
        setData(res.data);
      } catch (e) {
        console.error("Error cargando reportes:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [usuario.numero_cuenta]);

  if (loading) return <div id="reportesContainer"><p>Cargando reportes...</p></div>;

  const { ingresos, egresos, deuda_pendiente, historialTransacciones, prestamosActivos, resumenMensual } = data || {};

  return (
    <div id="reportesContainer">
      <h1>Reportes Financieros</h1>

      <div className="cards">
        <div className="card kpi">
          <h3>Ingresos</h3>
          <p>${ingresos}</p>
        </div>
        <div className="card kpi warning">
          <h3>Egresos</h3>
          <p>${egresos}</p>
        </div>
        <div className="card kpi danger">
          <h3>Deuda Pendiente</h3>
          <p>${deuda_pendiente}</p>
        </div>
      </div>

      <div className="card">
        <h2>Historial de transacciones (últimas 20)</h2>
        {(!historialTransacciones || historialTransacciones.length === 0) ? (
          <p>No hay movimientos.</p>
        ) : (
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tipo</th>
                <th>Monto</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {historialTransacciones.map(t => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.tipo}</td>
                  <td>${t.monto}</td>
                  <td>{new Date(t.fecha).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>Préstamos activos</h2>
        {(!prestamosActivos || prestamosActivos.length === 0) ? (
          <p>No tienes préstamos activos.</p>
        ) : (
          <ul>
            {prestamosActivos.map(p => (
              <li key={p.id}>
                #{p.id} — ${p.monto} — pendiente ${p.saldo_pendiente} — {p.plazo_meses} meses — tasa {p.tasa}% — {new Date(p.fecha).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h2>Resumen mensual</h2>
        {(!resumenMensual || resumenMensual.length === 0) ? (
          <p>Sin datos mensuales.</p>
        ) : (
          <table className="tabla">
            <thead>
              <tr>
                <th>Mes</th>
                <th>Ingresos</th>
                <th>Egresos</th>
              </tr>
            </thead>
            <tbody>
              {resumenMensual.map(r => (
                <tr key={r.mes}>
                  <td>{r.mes}</td>
                  <td>${r.ingresos}</td>
                  <td>${r.egresos}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

export default Reportes;
