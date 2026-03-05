import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alerta, setAlerta] = useState({});

  const { auth, setAuth } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();

    // Validar que no haya campos vacíos
    if ([email, password].includes("")) {
      setAlerta({ msg: "Todos los campos son obligatorios", error: true });
      return;
    }

    try {
      const { data } = await clienteAxios.post("/veterinarios/login", { email, password });
      // Almacenar el token en localStorage
      localStorage.setItem("token", data.token);
      // Actualizar el state de auth
      setAuth(data);
      // Redireccionar al admin
      navigate("/admin");
    } catch (error) {
      setAlerta({ msg: error.response.data.msg, error: true });
    }
  };

  const { msg } = alerta;

  return (
    <>
      <div className="md:content-center">
        <h1 className="text-indigo-600 font-black text-6xl">
          Inicia Sesión y Administra tus{" "}
          <span className="text-black">Pacientes</span>
        </h1>
      </div>
      <div className="mt-10 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white max-w-xl">
        {alerta.msg && <Alerta alerta={alerta} />}
        <form onSubmit={handleSubmit}>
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

          <input
            type="submit"
            value="Iniciar Sesión"
            className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 md:w-auto"
          />
        </form>

        <nav className="mt-10 md:mt-5 lg:flex lg:justify-between">
          <Link
            to="/registrar"
            className="block text-center my-5 text-gray-500 hover:cursor-pointer hover:text-indigo-600 hover:underline"
          >
            ¿No tienes una cuenta? Regístrate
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

export default Login;
