import styles from "./Auth.module.css";
import lock from "../../assets/icons/lock.svg";

const ResetPassword = () => {
  return (
    <div className={styles.wrapper}>
      <div>
        <div className={styles.card}>
          <img className={styles.lock} src={lock} alt="Lock Icon" />
          <p className={styles.headerSecond}>Trouble logging in?</p>
          <p className={styles.text} style={{ marginBottom: "16px" }}>
            Enter your email, phone, or username and we’ll send you a link to
            get back into your account.
          </p>

          <form className={styles.form}>
            <input className={styles.input} placeholder="Email or Username" />

            <button className={styles.button}>Reset your password</button>
          </form>

          <div className={styles.divider}>OR</div>

          <a className={styles.link} href="/register">
            Create new account
          </a>
        </div>

        <div className={styles.secondaryCard}>
          <a className={styles.secondaryLink} href="/login">
            Back to login
          </a>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
