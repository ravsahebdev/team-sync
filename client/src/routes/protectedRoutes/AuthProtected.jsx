import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const AuthProtected = () => {
  let { employee, isLoading } = useSelector((store) => store.auth);

  if (isLoading) return <h1>Loading...</h1>;

  if (employee) {
    return <Navigate to={"/home"} replace />;
  }

  return <Outlet />;
};

export default AuthProtected;
