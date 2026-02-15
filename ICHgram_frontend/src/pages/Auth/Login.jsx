import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import styles from "./Auth.module.css";
import previewImg from "../../assets/images/preview.png";
import logo from "../../assets/icons/logo.svg";

import { loginThunk } from "../../features/auth/authThunks";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuth, isLoading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(loginThunk(formData));
  };

  useEffect(() => {
    if (isAuth) {
      navigate("/main");
    }
  }, [isAuth, navigate]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.phoneMockup}>
          <img src={previewImg} alt="App preview" />
        </div>

        <div>
          <div className={styles.card}>
            <img className={styles.logo} src={logo} alt="App logo" />

            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                className={styles.input}
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />

              <input
                className={styles.input}
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              {error && <p className={styles.error}>{error}</p>}

              <button
                className={styles.button}
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Log in"}
              </button>
            </form>

            <div className={styles.divider}>OR</div>

            <a className={styles.link} href="/reset-password">
              Forgot password?
            </a>
          </div>

          <div className={styles.secondaryCard}>
            Don’t have an account?{" "}
            <a className={styles.secondaryLink} href="/register">
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
