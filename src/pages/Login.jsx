import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import { buscarUsuarioPorEmail } from "../services/usuarioService";
import "./../styles/login.css";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {

    const usuario = localStorage.getItem("usuario");

    if (usuario) {
      navigate("/");
    }

  }, []);

  async function ingresar() {

    try {

      if (!email || !password) {

        alert("Complete todos los campos");

        return;
      }

      const usuario = await buscarUsuarioPorEmail(email);

      if (!usuario) {

        alert("Usuario no registrado");

        return;
      }

      if (
        usuario.password &&
        usuario.password !== password
      ) {

        alert("Contraseña incorrecta");

        return;
      }

      localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)
      );

      navigate("/");

    } catch (error) {

      console.log("ERROR BACKEND:", error);

      alert("Error conectando con el servidor");
    }
  }

  return (

    <div className="login">

      <div className="loginCard">

        <div className="logo">
          🐜 AntCoins
        </div>

        <h1>Bienvenido</h1>

        <div className="input">

          <FiMail />

          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

        </div>

        <div className="input">

          <FiLock />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

        </div>

        <div className="buttons">

          <button onClick={ingresar}>
            Ingresar
          </button>

          <button
            className="registerButton"
            onClick={() =>
              navigate("/registro")
            }
          >
            Crear cuenta
          </button>

        </div>

      </div>

    </div>
  );
}