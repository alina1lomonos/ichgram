import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

const PrivateRoute = () => {
  const { isAuth, isLoading, user } = useAppSelector((state) => state.auth);

  if (isLoading) {
    return null; // или <Loader />
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  /*if (isAuth && user && !user.isProfileCompleted) {
    return <Navigate to="/profile/edit" replace />;
  }*/

  return <Outlet />;
};

export default PrivateRoute;
