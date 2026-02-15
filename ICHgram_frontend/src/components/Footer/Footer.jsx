import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <ul className={styles.nav}>
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/search">Search</a>
        </li>
        <li>
          <a href="/explore">Explore</a>
        </li>
        <li>
          <a href="/messages">Messages</a>
        </li>
        <li>
          <a href="/notifications">Notifications</a>
        </li>
        <li>
          <a href="/create">Create</a>
        </li>
      </ul>
      <p>© 2024 ICHgram</p>
    </footer>
  );
};

export default Footer;
