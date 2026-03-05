import { useState, useEffect, createContext } from "react";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";

const PacientesContext = createContext();

export const PacientesProvider = ({ children }) => {
  const [pacientes, setPacientes] = useState([]);
  const [paciente, setPaciente] = useState({});
  const [pacienteAEliminar, setPacienteAEliminar] = useState({});
  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false);

  const { auth } = useAuth();

  useEffect(() => {
    const obtenerPacientes = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const config = {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
        const { data } = await clienteAxios("/pacientes", config);
        setPacientes(data);
      } catch (error) {
        console.log(error);
      }
    };
    obtenerPacientes();
  }, [auth]);

  const guardarPaciente = async (dataPaciente) => {
    // console.log("guardarPaciente - dataPaciente: ", dataPaciente);
    const token = localStorage.getItem("token");
    if (!token) return;

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    if (dataPaciente._id) {
      // Editando un paciente existente
      try {
        const { data } = await clienteAxios.put(
          `/pacientes/${dataPaciente._id}`,
          dataPaciente,
          config,
        );

        const pacientesActualizados = pacientes.map((pacienteState) => {
          return pacienteState._id === data._id ? data : pacienteState;
        });
        setPacientes(pacientesActualizados);
      } catch (error) {
        console.log(error);
      }
    } else {
      // Creando un nuevo paciente
      try {
        // Sacamos el id del paciente porque el backend lo genera automáticamente y no lo necesitamos enviar en la petición POST. Aunque es null, genera error, devolviendo un poaciente sin el id generado por el backend.
        const { _id, ...dataSinId } = dataPaciente;
        // console.log("guardarPaciente nuevo - dataSinId: ", dataSinId);
        const { data } = await clienteAxios.post(
          "/pacientes",
          dataSinId,
          config,
        );
        // console.log("guardarPaciente nuevo - data: ", data);
        const { createdAt, updatedAt, __v, ...pacienteAlmacenado } = data;
        // console.log(
        //   "guardarPaciente nuevo - pacienteAlmacenado: ",
        //   pacienteAlmacenado,
        // );
        setPacientes([pacienteAlmacenado, ...pacientes]);
      } catch (error) {
        console.log(error);
      }
    }
  };

  const eliminarPaciente = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await clienteAxios.delete(`/pacientes/${id}`, config);
      // console.log("eliminarPaciente - data: ", data);
      const pacientesActualizados = pacientes.filter(
        (pacienteState) => pacienteState._id !== id,
      );
      setPacientes(pacientesActualizados);
    } catch (error) {
      console.log(error);
    }
  };

  const settearEdicion = (dataPaciente) => {
    // console.log("settearEdicion - paciente: ", paciente);
    setPaciente(dataPaciente);
  };

  const cancelarEdicion = () => {
    setPaciente({});
  };

  return (
    <PacientesContext.Provider
      value={{
        pacientes,
        guardarPaciente,
        settearEdicion,
        cancelarEdicion,
        paciente,
        eliminarPaciente,
        pacienteAEliminar,
        setPacienteAEliminar,
        modalEliminarAbierto,
        setModalEliminarAbierto,
      }}
    >
      {children}
    </PacientesContext.Provider>
  );
};

export default PacientesContext;
