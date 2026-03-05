import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import clienteAxios from "../config/axios";
import Alerta from "../components/Alerta";

const Confirmar = () => {
  const [cuentaConfirmada, setCuentaConfirmada] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState({});

  const { id } = useParams();

  useEffect(() => {
    const confirmarCuenta = async () => {
      try {
        const url = `/veterinarios/confirmar/${id}`;

        const { data } = await clienteAxios.get(url);
        // console.log("Data: ", data);

        setCuentaConfirmada(true);

        setAlerta({ msg: data.msg, error: false });
      } catch (error) {
        // console.log(error.response);
        // Nota: debido al doble render del modo estricto de React, puede caer aca
        setAlerta({
          msg: error.response.data.msg,
          error: true,
        });
      }

      setCargando(false);
    };

    confirmarCuenta();
  }, []);

  return (
    <>
      <div className="md:content-center">
        <h1 className="text-indigo-600 font-black text-6xl">
          Confirma tu cuenta y Administra{" "}
          <span className="text-black">tus Pacientes</span>
        </h1>
      </div>
      <div className="mt-10 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white max-w-xl">
        {!cargando && <Alerta alerta={alerta} />}

        <nav className="mt-10 md:mt-5 lg:flex lg:justify-center">
          {cuentaConfirmada && (
            <Link
              to="/"
              className="block text-center my-5 text-gray-500 hover:cursor-pointer hover:text-indigo-600 hover:underline"
            >
              Iniciar Sesión
            </Link>
          )}

          {!cuentaConfirmada && !cargando && (
            <Link
              to="/registrar"
              className="block text-center my-5 text-gray-500 hover:cursor-pointer hover:text-indigo-600 hover:underline"
            >
              ¿No tienes una cuenta? Regístrate
            </Link>
          )}
        </nav>
      </div>
    </>
  );
};

export default Confirmar;
