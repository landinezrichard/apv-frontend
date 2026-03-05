import { Outlet, Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Spinner from "../components/Spinner";
import Header from "../components/Header";
import Footer from "../components/Footer";

const AdminLayout = () => {
  const { auth, cargando } = useAuth();

  // console.log("AdminLayout - auth: ", auth);

  if (cargando) return <Spinner />;

  return (
    <>
      <Header />
      {auth?._id ? (
        <main className="container mx-auto mt-10 px-4">
          <Outlet />
        </main>
      ) : (
        <Navigate to="/" />
      )}
      <Footer />
    </>
  );
};

export default AdminLayout;
