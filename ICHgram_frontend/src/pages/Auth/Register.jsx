import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import styles from "../Auth/Auth.module.css";
import logo from "../../assets/icons/logo.svg";

import { checkUsername } from "../../api/user.api";
import { registerThunk } from "../../features/auth/authThunks.js";
import { useDebounce } from "../../hooks/useDebounce";

const passwordRules = {
  uppercase: /[A-Z]/,
  number: /\d/,
  special: /[^A-Za-z0-9]/,
};

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [showPasswordHint, setShowPasswordHint] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);

  const debouncedUsername = useDebounce(formData.username, 500);

  const passwordInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "fullName" && !/^[A-Za-z\s]*$/.test(value)) return;

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));

    if (name === "password") {
      setShowPasswordHint(value.length > 0);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        passwordInputRef.current &&
        !passwordInputRef.current.contains(event.target)
      ) {
        setShowPasswordHint(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (formData.email && !formData.email.includes("@")) {
      setErrors((prev) => ({ ...prev, email: "Email must contain @" }));
    }
  }, [formData.email]);

  useEffect(() => {
    if (!debouncedUsername) return;

    const check = async () => {
      setIsCheckingUsername(true);
      try {
        const res = await checkUsername(debouncedUsername);
        if (!res.available) {
          setErrors((prev) => ({
            ...prev,
            username: "This username is already taken",
          }));
        }
      } finally {
        setIsCheckingUsername(false);
      }
    };

    check();
  }, [debouncedUsername]);

  useEffect(() => {
    const valid =
      passwordRules.uppercase.test(formData.password) &&
      passwordRules.number.test(formData.password) &&
      passwordRules.special.test(formData.password);

    setPasswordValid(valid);
  }, [formData.password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.values(errors).some(Boolean)) return;
    if (!passwordValid) return;

    const res = await dispatch(registerThunk(formData));
    if (res.meta.requestStatus === "fulfilled") {
      navigate("/");
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.containerRegister}>
        <div className={styles.card}>
          <img src={logo} alt="ICHgram" className={styles.logo} />

          <p className={styles.header}>
            Sign up to see photos and videos from your friends.
          </p>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email}</span>
            )}

            <input
              className={styles.input}
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
            />

            <input
              className={styles.input}
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />
            {errors.username && (
              <span className={styles.error}>{errors.username}</span>
            )}

            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              ref={passwordInputRef}
            />

            {showPasswordHint && (
              <div className={styles.passwordHint}>
                <p className={styles.rule}>
                  {passwordRules.uppercase.test(formData.password) && (
                    <span className={styles.ok}>✔</span>
                  )}
                  Uppercase letter
                </p>

                <p className={styles.rule}>
                  {passwordRules.number.test(formData.password) && (
                    <span className={styles.ok}>✔</span>
                  )}
                  Number
                </p>

                <p className={styles.rule}>
                  {passwordRules.special.test(formData.password) && (
                    <span className={styles.ok}>✔</span>
                  )}
                  Special character
                </p>
              </div>
            )}

            <div className={styles.textDiv}>
              <p className={styles.text}>
                People who use our service may have uploaded your contact
                information to Instagram.
                <a className={styles.link} href="#">
                  Learn More
                </a>
              </p>
              <p className={styles.text}>
                By signing up, you agree to our
                <a className={styles.link} href="#">
                  Terms
                </a>
                ,
                <a className={styles.link} href="#">
                  Privacy Policy
                </a>
                , and
                <a className={styles.link} href="#">
                  Cookies Policy
                </a>
                .
              </p>
            </div>

            <button
              className={styles.button}
              disabled={isCheckingUsername || isLoading}
            >
              Sign up
            </button>

            {error && <span className={styles.error}>{error}</span>}
          </form>
        </div>
        <div className={styles.secondaryCard}>
          Have an account?{" "}
          <a className={styles.secondaryLink} href="/login">
            Log in
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;
