import { useState, useEffect } from "react";
import Alerta from "./Alerta";
import usePacientes from "../hooks/usePacientes";

const Formulario = () => {
  const [nombre, setNombre] = useState("");
  const [propietario, setPropietario] = useState("");
  const [email, setEmail] = useState("");
  const [fecha, setFecha] = useState("");
  const [sintomas, setSintomas] = useState("");
  const [id, setId] = useState(null);
  const [alerta, setAlerta] = useState({});

  const { guardarPaciente, paciente, cancelarEdicion } = usePacientes();

  useEffect(() => {
    if (paciente?.nombre) {
      setNombre(paciente.nombre);
      setPropietario(paciente.propietario);
      setEmail(paciente.email);
      setFecha(formatearFecha(paciente.fecha));
      setSintomas(paciente.sintomas);
      setId(paciente._id);
    }
  }, [paciente]);

  const { msg } = alerta;

  const formatearFecha = (fecha) => {
    // Formatea fecha: "yyyy-MM-dd"
    // (1) Convierte el string a Date
    // (2) Lo convierte a ISO string (formato: "2026-02-28T00:00:00.000Z")
    // (3) Divide por la T y toma solo la primera parte: "2026-02-28"
    return new Date(fecha).toISOString().split("T")[0];
  };

  const resetForm = () => {
    setNombre("");
    setPropietario("");
    setEmail("");
    setFecha("");
    setSintomas("");
    setId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar que no haya campos vacíos
    if ([nombre, propietario, email, fecha, sintomas].includes("")) {
      setAlerta({ msg: "Todos los campos son obligatorios", error: true });
      setTimeout(() => {
        setAlerta({});
      }, 3000);
      return;
    }

    guardarPaciente({ nombre, propietario, email, fecha, sintomas, _id: id });
    setAlerta({ msg: "Guardado Correctamente", error: false });
    setTimeout(() => {
      setAlerta({});
    }, 3000);
    resetForm();
  };

  return (
    <>
      <h2 className="font-black text-3xl text-center">
        Administrador de Pacientes
      </h2>
      <p className="text-xl mt-5 mb-10 text-center">
        Añade tus Pacientes y {""}
        <span className="text-indigo-600 font-bold">Administralos</span>
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white py-10 px-5 mb-10 lg:mb-5 shadow-md rounded-md"
      >
        <div className="mb-5">
          <label
            htmlFor="nombre"
            className="block text-gray-700 uppercase font-bold text-sm"
          >
            Nombre Paciente:
          </label>
          <input
            className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
            type="text"
            id="nombre"
            placeholder="Nombre Paciente"
            name="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="propietario"
            className="block text-gray-700 uppercase font-bold text-sm"
          >
            Nombre Propietario:
          </label>
          <input
            className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
            type="text"
            id="propietario"
            placeholder="Nombre Propietario"
            name="propietario"
            value={propietario}
            onChange={(e) => setPropietario(e.target.value)}
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="email"
            className="block text-gray-700 uppercase font-bold text-sm"
          >
            Email Contacto
          </label>
          <input
            className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
            type="email"
            id="email"
            placeholder="E-mail Contacto"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="fecha"
            className="block text-gray-700 uppercase font-bold text-sm"
          >
            Fecha Alta
          </label>
          <input
            className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
            type="date"
            id="fecha"
            name="fecha"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="sintomas"
            className="block text-gray-700 uppercase font-bold text-sm"
          >
            Síntomas
          </label>
          <textarea
            className="border w-full p-2 mt-2 placeholder-gray-400 rounded-md bg-gray-50"
            id="sintomas"
            name="sintomas"
            placeholder="Síntomas del Paciente"
            value={sintomas}
            onChange={(e) => setSintomas(e.target.value)}
          ></textarea>
        </div>

        {alerta.msg && <Alerta alerta={alerta} />}

        <div className="flex justify-center items-center gap-2.5">
          <input
            type="submit"
            className="bg-indigo-600 max-w-[300px] w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors rounded-md"
            value={id ? "Guardar Cambios" : "  Registrar Paciente"}
          />

          {id && (
            <button
              className="bg-red-500 max-w-[300px] self-center w-full p-3 text-white uppercase font-bold hover:bg-red-700 cursor-pointer transition-colors rounded-md"
              onClick={() => {
                resetForm();
                cancelarEdicion();
              }}
              type="button"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </>
  );
};

export default Formulario;
