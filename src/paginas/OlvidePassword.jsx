import { useState } from "react";
import { Link } from "react-router-dom";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";

const OlvidePassword = () => {
  const [email, setEmail] = useState("");
  const [alerta, setAlerta] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(email === "" || email.length < 6) {
      setAlerta({msg: "El email es obligatorio", error: true});
      return;
    }

    try {
      const { data } = await clienteAxios.post('/veterinarios/olvide-password', {email});

      // console.log("Data olvide password: ", data);

      setAlerta({msg: data.msg, error: false});
    } catch (error) {
      setAlerta({msg: error.response.data.msg, error: true});
    }
  };

  const { msg } = alerta;

  return (
    <>
      <div className="md:content-center">
        <h1 className="text-indigo-600 font-black text-6xl">
          Recupera tu acceso y Administra{" "}
          <span className="text-black">tus Pacientes</span>
        </h1>
      </div>
      <div className="mt-10 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white max-w-xl">
        
        {msg && <Alerta alerta={alerta} />}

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
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <input
            type="submit"
            value="Enviar Instrucciones"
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
            to="/registrar"
            className="block text-center my-5 text-gray-500 hover:cursor-pointer hover:text-indigo-600 hover:underline"
          >
            ¿No tienes una cuenta? Regístrate
          </Link>
        </nav>
      </div>
    </>
  );
};

export default OlvidePassword;
