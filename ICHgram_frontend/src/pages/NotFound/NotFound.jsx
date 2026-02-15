import styles from "./NotFound.module.css";
import previewImg from "../../assets/images/preview.png";

const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.phoneMockup}>
        <img src={previewImg} alt="App preview" />
      </div>
      <div className={styles.textDiv}>
        <p className={styles.header}>Oops! Page Not Found (404 Error)</p>
        <p className={styles.text}>
          We're sorry, but the page you're looking for doesn't seem to exist. If
          you typed the URL manually, please double-check the spelling. If you
          clicked on a link, it may be outdated or broken.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
