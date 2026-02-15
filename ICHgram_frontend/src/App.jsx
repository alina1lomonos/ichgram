import { useEffect } from "react";
import { useAppDispatch } from "./app/hooks";
import { getMeThunk } from "./features/auth/authThunks";
import AppRouter from "./routes/AppRouter";

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(getMeThunk());
    }
  }, [dispatch]);

  return <AppRouter />;
};

export default App;
