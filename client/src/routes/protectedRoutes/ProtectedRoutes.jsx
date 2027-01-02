import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import AppBootSplash from "../../app/ui/components/AppBootSplash";

const ProtectedRoutes = () => {
  const { employee, isLoading } = useSelector((store) => store.auth);

  if (isLoading) return <AppBootSplash />;

  if (!employee) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
