import { useState, useEffect, use } from "react";
import useAuth from "../hooks/useAuth";
import AdminNav from "../components/AdminNav";
import Alerta from "../components/Alerta";

const EditarPerfil = () => {
  const { auth, actualizarPerfil } = useAuth();
  const [perfil, setPerfil] = useState({});
  const [alerta, setAlerta] = useState({});

  useEffect(() => {
    setPerfil(auth);
  }, [auth]);

  console.log("EditarPerfil - perfil: ", perfil);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar campos vacios
    const { nombre, email } = perfil;
    if ([nombre, email].includes("")) {
      setAlerta({ msg: "Nombre* y Email* son obligatorios", error: true });

      setTimeout(() => {
        setAlerta({});
      }, 3000);

      return;
    }

    const resultado = await actualizarPerfil(perfil);
    setAlerta(resultado);
    setTimeout(() => {
      setAlerta({});
    }, 3000);
  };

  const { msg } = alerta;

  return (
    <>
      <AdminNav />
      <h2 className="font-black text-3xl text-center mt-10">Editar Perfil</h2>
      <p className="text-xl mt-5 mb-10 text-center">
        Modifica tu {""}
        <span className="text-indigo-600 font-bold">Información aquí:</span>
      </p>

      <div className="flex justify-center">
        <div className="w-full md:w-1/2 bg-white shadow rounded-lg p-5">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label
                className="block text-gray-700 uppercase font-bold text-sm"
                htmlFor="nombre"
              >
                Nombre*
              </label>
              <input
                className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
                type="text"
                id="nombre"
                placeholder="Nombre Paciente"
                name="nombre"
                value={perfil.nombre || ""}
                onChange={(e) =>
                  setPerfil({
                    ...perfil,
                    [e.target.name]: e.target.value,
                  })
                }
              />
            </div>
            <div className="mb-3">
              <label
                htmlFor="email"
                className="block text-gray-700 uppercase font-bold text-sm"
              >
                Email*
              </label>
              <input
                className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
                type="email"
                id="email"
                placeholder="E-mail"
                name="email"
                value={perfil.email || ""}
                onChange={(e) =>
                  setPerfil({
                    ...perfil,
                    [e.target.name]: e.target.value,
                  })
                }
              />
            </div>
            <div className="mb-3">
              <label
                htmlFor="telefono"
                className="block text-gray-700 uppercase font-bold text-sm"
              >
                Teléfono
              </label>
              <input
                className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
                type="text"
                id="telefono"
                placeholder="Teléfono Contacto"
                name="telefono"
                value={perfil.telefono || ""}
                onChange={(e) =>
                  setPerfil({
                    ...perfil,
                    [e.target.name]: e.target.value,
                  })
                }
              />
            </div>
            <div className="mb-3">
              <label
                htmlFor="web"
                className="block text-gray-700 uppercase font-bold text-sm"
              >
                Sitio Web
              </label>
              <input
                className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
                type="text"
                id="web"
                placeholder="Web"
                name="web"
                value={perfil.web || ""}
                onChange={(e) =>
                  setPerfil({
                    ...perfil,
                    [e.target.name]: e.target.value,
                  })
                }
              />
            </div>

            {alerta.msg && <Alerta alerta={alerta} />}

            <div className="flex justify-center items-center gap-2.5 mt-5">
              <input
                type="submit"
                className="bg-indigo-600 max-w-[300px] w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors rounded-md"
                value="Guardar Cambios"
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditarPerfil;
