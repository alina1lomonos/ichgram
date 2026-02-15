import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isAuth } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return {
    user,
    token,
    isAuth,
    logout: handleLogout,
  };
};
