import usePacientes from "../hooks/usePacientes";

const Paciente = ({ paciente }) => {
  const { _id, nombre, propietario, email, fecha, sintomas } = paciente;

  const { settearEdicion, setModalEliminarAbierto, setPacienteAEliminar } = usePacientes();

  const formatearFecha = (fecha) => {
    // Formatea fecha: DD de mes de YYYY
    let nuevafecha = new Date(fecha);
    // Ajustar la fecha para que se muestre correctamente en la zona horaria local
    nuevafecha = nuevafecha.setMinutes(
      nuevafecha.getMinutes() + nuevafecha.getTimezoneOffset(),
    );
    return new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(
      nuevafecha,
    );
  };

  const handleClickEliminar = () => {
    setPacienteAEliminar(paciente);
    setModalEliminarAbierto(true);
  };

  return (
    <div className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl first:mt-0 last:mb-1">
      <p className="font-normal mb-3 text-gray-700 normal-case">
        <span className="font-bold uppercase text-indigo-700">Paciente: </span>{" "}
        {nombre}
      </p>
      <p className="font-normal mb-3 text-gray-700 normal-case">
        <span className="font-bold uppercase text-indigo-700">
          Propietario:{" "}
        </span>{" "}
        {propietario}
      </p>
      <p className="font-normal mb-3 text-gray-700 normal-case">
        <span className="font-bold uppercase text-indigo-700">
          E-mail Contacto:{" "}
        </span>{" "}
        {email}
      </p>
      <p className="font-normal mb-3 text-gray-700 normal-case">
        <span className="font-bold uppercase text-indigo-700">
          Fecha de Alta:{" "}
        </span>{" "}
        {formatearFecha(fecha)}
      </p>
      <p className="font-normal mb-3 text-gray-700 normal-case">
        <span className="font-bold uppercase text-indigo-700">Síntomas: </span>{" "}
        {sintomas}
      </p>

      <div className="flex justify-between flex-wrap gap-2 mt-10">
        <button
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg flex items-center gap-2"
          onClick={() => {
            settearEdicion(paciente);
          }}
        >
          Editar
          <svg
            fill="none"
            className="h-5 w-5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
          </svg>
        </button>
        <button
          className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg flex items-center gap-2"
          onClick={handleClickEliminar}
        >
          Eliminar
          <svg
            fill="none"
            className="h-5 w-5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Paciente;
