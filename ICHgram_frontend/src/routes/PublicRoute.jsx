import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

const PublicRoute = () => {
  const { isAuth, isLoading } = useAppSelector((state) => state.auth);

  if (isLoading) {
    return null; // или <Loader />
  }

  return isAuth ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;
