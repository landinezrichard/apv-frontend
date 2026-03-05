import usePacientes from "../hooks/usePacientes";
import Paciente from "./Paciente";

const ListadoPacientes = () => {
  const { pacientes } = usePacientes();
  // console.log("ListadoPacientes- pacientes: ", pacientes);

  return (
    <>
      {pacientes.length ? (
        <>
          <h2 className="font-black text-3xl text-center">
            Listado de Pacientes
          </h2>
          <p className="text-xl mt-5 mb-10 text-center">
            Administra tus {""}
            <span className="text-indigo-600 font-bold">Pacientes y Citas</span>
          </p>

          <div className="md:overflow-y-scroll md:max-h-[620px]">
            {pacientes.map((paciente) => (
              <Paciente key={paciente._id} paciente={paciente} />
            ))}
          </div>
        </>
      ) : (
        <>
          <h2 className="font-black text-3xl text-center">No Hay Pacientes</h2>
          <p className="text-xl mt-5 mb-10 text-center">
            Empieza agregando {""}
            <span className="text-indigo-600 font-bold">Pacientes</span> {""}y
            aparecerán aquí.
          </p>
        </>
      )}
    </>
  );
};

export default ListadoPacientes;
