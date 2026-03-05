import { useState } from "react";
import { Link } from "react-router-dom";
import clienteAxios from "../config/axios";
import Alerta from "../components/Alerta";

const Registrar = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repetirPassword, setRepetirPassword] = useState("");

  const [alerta, setAlerta] = useState({});

  const clearForm = () => {
    setNombre("");
    setEmail("");
    setPassword("");
    setRepetirPassword("");
  }

  const handleSubmitForm = async (e) => {
    e.preventDefault();

    if ([nombre, email, password, repetirPassword].includes("")) {
      // console.log("Todos los campos son obligatorios");
      setAlerta({ msg: "Todos los campos son obligatorios", error: true });
      return;
    }

    if (password !== repetirPassword) {
      // console.log("Los passwords no son iguales");
      setAlerta({ msg: "Los passwords no son iguales", error: true });
      return;
    }

    if (password.length < 6) {
      // console.log("El password es muy corto, agrega minimo 6 caracteres");
      setAlerta({
        msg: "El password es muy corto, agrega minimo 6 caracteres",
        error: true,
      });
      return;
    }

    setAlerta({});

    // Crear el usuario en el backend (API)

    try {
      const url = `/veterinarios`;
      const respuesta = await clienteAxios.post(url, { nombre, email, password });
      // console.log("Respuesta crear usuario: ", respuesta);

      setAlerta({ msg: "Creado correctamente, revisa tu email", error: false });
      clearForm();
    } catch (error) {
      // console.log(error.response.data.msg);
      setAlerta({ msg: error.response.data.msg, error: true });
    }
  };

  const { msg } = alerta;

  return (
    <>
      <div className="md:content-center">
        <h1 className="text-indigo-600 font-black text-6xl">
          Crea tu cuenta y Administra{" "}
          <span className="text-black">tus Pacientes</span>
        </h1>
      </div>
      <div className="mt-10 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white max-w-xl">
        {alerta.msg && <Alerta alerta={alerta} />}

        <form onSubmit={handleSubmitForm}>
          <div className="mb-5">
            <label className="uppercase text-gray-600 block text-xl font-bold">
              Nombre
            </label>
            <input
              type="text"
              placeholder="Nombre"
              className="border w-full p-3 mt-2 bg-gray-50 rounded-xl"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="mb-5">
            <label className="uppercase text-gray-600 block text-xl font-bold">
              Email
            </label>
            <input
              type="email"
              placeholder="Email"
              className="border w-full p-3 mt-2 bg-gray-50 rounded-xl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-5">
            <label className="uppercase text-gray-600 block text-xl font-bold">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              className="border w-full p-3 mt-2 bg-gray-50 rounded-xl"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-5">
            <label className="uppercase text-gray-600 block text-xl font-bold">
              Repetir Password
            </label>
            <input
              type="password"
              placeholder="Repetir Password"
              className="border w-full p-3 mt-2 bg-gray-50 rounded-xl"
              value={repetirPassword}
              onChange={(e) => setRepetirPassword(e.target.value)}
            />
          </div>

          <input
            type="submit"
            value="Crear Cuenta"
            className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 md:w-auto"
          />
        </form>

        <nav className="mt-10 md:mt-5 lg:flex lg:justify-between">
          <Link
            to="/"
            className="block text-center my-5 text-gray-500 hover:cursor-pointer hover:text-indigo-600 hover:underline"
          >
            ¿Ya tienes una cuenta? Inicia Sesión
          </Link>

          <Link
            to="/olvide-password"
            className="block text-center my-5 text-gray-500 hover:cursor-pointer hover:text-indigo-600 hover:underline"
          >
            Olvidé mi password
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Registrar;
