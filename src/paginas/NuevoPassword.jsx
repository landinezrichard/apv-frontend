import { useState, useEffect, use } from "react";
import { useParams, Link } from "react-router-dom";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";

const NuevoPassword = () => {
  const [password, setPassword] = useState("");
  const [alerta, setAlerta] = useState({});
  const [tokenValido, setTokenValido] = useState(false);
  const [passwordModificado, setPasswordModificado] = useState(false);
  const { token } = useParams();

  useEffect(() => {
    const comprobarToken = async () => {
      try {
        await clienteAxios(`/veterinarios/olvide-password/${token}`);
        setAlerta({ msg: "Coloca tu nuevo password", error: false });
        setTokenValido(true);
      } catch (error) {
        setAlerta({ msg: "Hubo un error con el enlace", error: true });
      }
    };

    comprobarToken();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      setAlerta({
        msg: "El password debe ser minimo de 6 caracteres",
        error: true,
      });
      return;
    }

    try {
      const { data } = await clienteAxios.post(
        `/veterinarios/olvide-password/${token}`,
        { password },
      );
      setAlerta({ msg: data.msg, error: false });
      setPasswordModificado(true);
    } catch (error) {
      setAlerta({ msg: "Hubo un error con el enlace", error: true });
    }
  };

  const { msg } = alerta;

  return (
    <>
      <div className="md:content-center">
        <h1 className="text-indigo-600 font-black text-6xl">
          Reestablece tu password y no Pierdas Acceso a{" "}
          <span className="text-black">tus Pacientes</span>
        </h1>
      </div>
      <div className="mt-10 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white max-w-xl">
        {alerta.msg && <Alerta alerta={alerta} />}

        {tokenValido && !passwordModificado && (
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="uppercase text-gray-600 block text-xl font-bold">
                Nuevo Password
              </label>
              <input
                type="password"
                placeholder="El Nuevo Password"
                className="border w-full p-3 mt-2 bg-gray-50 rounded-xl"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <input
              type="submit"
              value="Guardar Nuevo Password"
              className="bg-indigo-700 w-full py-3 px-10 rounded-xl text-white uppercase font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 md:w-auto"
            />
          </form>
        )}

        {passwordModificado && (
          <nav className="mt-10 md:mt-5 lg:flex lg:justify-between">
            <Link
              to="/"
              className="block text-center my-5 text-gray-500 hover:cursor-pointer hover:text-indigo-600 hover:underline"
            >
              Iniciar Sesión
            </Link>
          </nav>
        )}
      </div>
    </>
  );
};

export default NuevoPassword;
