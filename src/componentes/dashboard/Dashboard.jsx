import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const usuario = location.state?.nombreUsuario;

  const [cuenta, setCuenta] = useState(null);
  const [transacciones, setTransacciones] = useState([]);

  if (!usuario) { navigate("/"); return null; }

  const cargarCuenta = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/usuarios/${usuario.numero_cuenta}`);
      setCuenta(res.data.cuenta);
    } catch (e) {
      console.error("Error al cargar cuenta:", e);
    }
  };

  const cargarTransacciones = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/transacciones/${usuario.numero_cuenta}`);
      setTransacciones(res.data);
    } catch (e) {
      console.error("Error al obtener transacciones:", e);
    }
  };

  // cargar al entrar y cuando volvemos con forceReload
  useEffect(() => { cargarCuenta(); cargarTransacciones(); }, [location.state?.forceReload]);

  const handleLogout = () => navigate("/");
  const irACuentas = () => navigate("/cuentas", { state: { nombreUsuario: usuario } });
  const irATransacciones = () => navigate("/transacciones", { state: { nombreUsuario: usuario } });
  const irAPrestamos = () => navigate("/prestamos", { state: { nombreUsuario: usuario } });
  const irAReportes = () => navigate("/reportes", { state: { nombreUsuario: usuario } });

  return (
    <div id="dashboardContainer">
     <div className="header">
  <h1>Bienvenido, {usuario.nombre} 👋</h1>
  <button onClick={handleLogout} id="logoutButton">
    Cerrar sesión
  </button>
</div>


      <div className="infoContainer">
        <p><strong>Número de cuenta:</strong> {usuario.numero_cuenta}</p>
        <p><strong>Saldo actual:</strong> ${cuenta ? cuenta.saldo : usuario.saldo}</p>
      </div>

      <div id="menuContainer">
        <h2>Selecciona una opción:</h2>
        <div className="menuButtons">
          <button onClick={irACuentas}>Cuentas</button>
          <button onClick={irATransacciones}>Transacciones</button>
          <button onClick={irAPrestamos}>Préstamos</button>
          <button onClick={irAReportes}>Reportes</button>
        </div>
      </div>

      <div className="transaccionesContainer">
        <h2>Últimas transacciones</h2>
        {transacciones.length === 0 ? (
          <p>No hay transacciones registradas</p>
        ) : (
          <ul>
            {transacciones.map(t => (
              <li key={t.id}>
                <strong>{t.tipo.toUpperCase()}</strong> — ${t.monto} — {new Date(t.fecha).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
export default Dashboard;
