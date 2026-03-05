import { Outlet, Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Spinner from "../components/Spinner";

const AuthLayout = () => {
  const { auth, cargando } = useAuth();

  if (cargando) return <Spinner />;

  return (
    <>
      {auth?._id ? (
        <Navigate to="/admin" />
      ) : (
        <main className="container mx-auto md:grid md:grid-cols-2 gap-12 mt-12 p-4">
          <Outlet />
        </main>
      )}
    </>
  );
};

export default AuthLayout;
