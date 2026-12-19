import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const RoleBaseRoutes = ({ allowedRoles }) => {  
  let { employee } = useSelector((store) => store.auth);  

  if (!allowedRoles.includes(employee?.role)) { 
    return <Navigate to={"/unauthorized"} replace />;
  }

  return <Outlet />;
};

export default RoleBaseRoutes;
