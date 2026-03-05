import { useState } from "react";
import usePacientes from "../hooks/usePacientes";

import Formulario from "../components/Formulario";
import ListadoPacientes from "../components/ListadoPacientes";
import Modal from "../components/Modal";

const AdministrarPacientes = () => {

  const[mostrarFormulario, setMostrarFormulario] = useState(false);
  const { modalEliminarAbierto ,setModalEliminarAbierto } = usePacientes();

  return (
    <div className="flex flex-col md:flex-row">
      <button
        className="bg-indigo-600 max-w-[300px] self-center w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors mb-10 md:hidden rounded-md"
        onClick={() => setMostrarFormulario(!mostrarFormulario)}
      >
        {mostrarFormulario ? "Ocultar Formulario" : "Mostrar Formulario"}
      </button>
      <div className={`${mostrarFormulario ? 'block' : 'hidden'} md:block md:w-1/2 lg:w-2/5`}>
        <Formulario />
      </div>
      <div className="md:w-1/2 lg:w-3/5">
        <ListadoPacientes />
      </div>
      <Modal isOpen={modalEliminarAbierto} setIsOpen={setModalEliminarAbierto} />
    </div>
  );
};

export default AdministrarPacientes;
