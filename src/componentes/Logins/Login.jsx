import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");

  const handleLogin = async () => {
    if (!usuario || !contraseña) {
      alert("Por favor, completa todos los campos");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/auth/login", {
        usuario,
        contraseña,
      });

      if (response.data.success) {
        navigate("/dashboard", { state: { nombreUsuario: response.data.usuario } });
      } else {
        alert("Credenciales incorrectas");
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      alert("Error de conexión con el servidor");
    }
  };

  return (
    <div id="contenedorLogin">
      <h1>Bienvenido al Banco</h1>

      <input
        value={usuario}
        type="text"
        onChange={(e) => setUsuario(e.target.value)}
        className="inputLogin"
        placeholder="Nombre de usuario:"
      />

      <input
        value={contraseña}
        type="password"
        onChange={(e) => setContraseña(e.target.value)}
        className="inputLogin"
        placeholder="Contraseña:"
      />

      <button id="ButtonStyles" onClick={handleLogin}>
        Iniciar sesión
      </button>

      {/* 🔹 Aquí añadimos el enlace */}
      <p style={{ marginTop: "15px" }}>
        ¿No tienes cuenta?{" "}
        <span
          style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
          onClick={() => navigate("/register")}
        >
          Regístrate aquí
        </span>
      </p>
    </div>
  );
}

export default Login;
