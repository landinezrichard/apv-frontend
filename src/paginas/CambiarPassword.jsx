import { useState } from "react";
import AdminNav from "../components/AdminNav";
import Alerta from "../components/Alerta";
import useAuth from "../hooks/useAuth";

const CambiarPassword = () => {
  const [password, setPassword] = useState({
    pwd_actual: "",
    pwd_nuevo: "",
    pwd_confirmar: "",
  });
  const [alerta, setAlerta] = useState({});

  const { guardarPassword } = useAuth();

  const limpiarFormulario = () => {
    setPassword({
      pwd_actual: "",
      pwd_nuevo: "",
      pwd_confirmar: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Object.values(password).some(val => val === "")) {
      setAlerta({ msg: "Todos los campos son obligatorios", error: true });
      setTimeout(() => {
        setAlerta({});
      }, 3000);
      return;
    }

    if (password.pwd_nuevo.length < 6) {
      setAlerta({
        msg: "El nuevo password debe tener al menos 6 caracteres",
        error: true,
      });
      setTimeout(() => {
        setAlerta({});
      }, 3000);
      return;
    }

    if (password.pwd_nuevo !== password.pwd_confirmar) {
      setAlerta({
        msg: "El nuevo password y la confirmación no son iguales",
        error: true,
      });
      setTimeout(() => {
        setAlerta({});
      }, 3000);
      return;
    }

    const resultado = await guardarPassword(password);
    setAlerta(resultado);
    setTimeout(() => {
      setAlerta({});
    }, 3000);

    limpiarFormulario();
  };

  const { msg } = alerta;

  return (
    <>
      <AdminNav />
      <h2 className="font-black text-3xl text-center mt-10">
        Cambiar Password
      </h2>
      <p className="text-xl mt-5 mb-10 text-center">
        Modifica tu {""}
        <span className="text-indigo-600 font-bold">Password</span>
      </p>

      <div className="flex justify-center">
        <div className="w-full md:w-1/2 bg-white shadow rounded-lg p-5">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label
                className="block text-gray-700 uppercase font-bold text-sm"
                htmlFor="pwd_actual"
              >
                Password Actual*
              </label>
              <input
                className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
                type="password"
                id="pwd_actual"
                placeholder="Password Actual"
                name="pwd_actual"
                onChange={(e) => setPassword({...password, [e.target.name]: e.target.value})}
                value={password.pwd_actual || ""}
              />
            </div>
            <div className="mb-3">
              <label
                htmlFor="pwd_nuevo"
                className="block text-gray-700 uppercase font-bold text-sm"
              >
                Nuevo Password*
              </label>
              <input
                className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
                type="password"
                id="pwd_nuevo"
                placeholder="Nuevo Password"
                name="pwd_nuevo"
                onChange={(e) => setPassword({...password, [e.target.name]: e.target.value})}
                value={password.pwd_nuevo || ""}
              />
            </div>
            <div className="mb-3">
              <label
                htmlFor="pwd_confirmar"
                className="block text-gray-700 uppercase font-bold text-sm"
              >
                Confirmar Nuevo Password*
              </label>
              <input
                className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
                type="password"
                id="pwd_confirmar"
                placeholder="Confirmar Nuevo Password"
                name="pwd_confirmar"
                onChange={(e) => setPassword({...password, [e.target.name]: e.target.value})}
                value={password.pwd_confirmar || ""}
              />
            </div>

            {alerta.msg && <Alerta alerta={alerta} />}

            <div className="flex justify-center items-center gap-2.5 mt-5">
              <input
                type="submit"
                className="bg-indigo-600 max-w-[300px] w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors rounded-md"
                value="Actualizar Password"
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CambiarPassword;
