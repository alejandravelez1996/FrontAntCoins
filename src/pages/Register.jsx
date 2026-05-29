import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearUsuario } from "../services/usuarioService";
import "./../styles/login.css";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    tipodoc: "CC",
    documento: "",
    edad: "",
    email: "",
    telefono: "",
    direccion: "",
    saldoDisponible: ""
  });

  function cambiar(e) {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function registrar() {

    if (
      !form.nombre ||
      !form.apellido ||
      !form.documento ||
      !form.email
    ) {

      alert("Completa los campos obligatorios");

      return;
    }

    const usuario = {

      nombre: form.nombre.trim(),

      apellido: form.apellido.trim(),

      tipodoc: form.tipodoc,

      documento: form.documento.trim(),

      edad: form.edad
        ? Number(form.edad)
        : 0,

      email: form.email.trim(),

      telefono: form.telefono || "",

      direccion: form.direccion || "",

      saldoDisponible: form.saldoDisponible
        ? Number(form.saldoDisponible)
        : 0
    };

    try {

      await crearUsuario(usuario);

      alert("Usuario registrado correctamente");

      navigate("/login");

    } catch (error) {

      console.log(
        "ERROR BACKEND:",
        error
      );

      alert("Error al registrar usuario");
    }
  }

  return (

    <div className="login">

      <div className="registerCard">

        <div className="logo">
          🐜 AntCoins
        </div>

        <h1>Crear cuenta</h1>

        <div className="formGrid">

          <input
            name="nombre"
            placeholder="Nombre"
            onChange={cambiar}
          />

          <input
            name="apellido"
            placeholder="Apellido"
            onChange={cambiar}
          />

          <select
            name="tipodoc"
            onChange={cambiar}
          >

            <option value="CC">
              CC
            </option>

            <option value="TI">
              TI
            </option>

            <option value="CE">
              CE
            </option>

            <option value="PASAPORTE">
              PASAPORTE
            </option>

          </select>

          <input
            name="documento"
            placeholder="Documento"
            onChange={cambiar}
          />

          <input
            name="edad"
            type="number"
            placeholder="Edad"
            onChange={cambiar}
          />

          <input
            name="email"
            placeholder="Correo"
            onChange={cambiar}
          />

          <input
            name="telefono"
            placeholder="Telefono"
            onChange={cambiar}
          />

          <input
            name="direccion"
            placeholder="Direccion"
            onChange={cambiar}
          />

          <input
            name="saldoDisponible"
            type="number"
            placeholder="Saldo"
            onChange={cambiar}
          />

        </div>

        <div className="buttons">

          <button onClick={registrar}>
            Crear cuenta
          </button>

        </div>

      </div>

    </div>
  );
}