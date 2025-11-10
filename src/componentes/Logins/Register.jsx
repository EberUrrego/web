import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [cuenta, setCuenta] = useState("");
  const [saldo, setSaldo] = useState("");

  const handleRegister = async () => {
    if (!nombre || !contraseña || !cuenta) {
      alert("Por favor, completa los campos obligatorios");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/auth/register", {
        nombre,
        contraseña,
        numero_cuenta: cuenta,
        saldo,
      });

      if (response.data.success) {
        alert("Usuario registrado correctamente");
        navigate("/");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Error al registrar:", error);
      alert("Error de conexión con el servidor");
    }
  };

  return (
    <div id="registerContainer">
      <div id="registerBox">
        <h1>Registrar nuevo usuario</h1>

        <input
          type="text"
          placeholder="Nombre de usuario"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="inputRegister"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          className="inputRegister"
        />
        <input
          type="text"
          placeholder="Número de cuenta"
          value={cuenta}
          onChange={(e) => setCuenta(e.target.value)}
          className="inputRegister"
        />
        <input
          type="number"
          placeholder="Saldo inicial (opcional)"
          value={saldo}
          onChange={(e) => setSaldo(e.target.value)}
          className="inputRegister"
        />

        <button className="buttonRegister" onClick={handleRegister}>
          Registrar
        </button>

        <p className="linkBack" onClick={() => navigate("/")}>
          Volver al Login
        </p>
      </div>
    </div>
  );
}

export default Register;
