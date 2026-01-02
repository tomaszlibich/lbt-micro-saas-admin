import { Link } from "react-router-dom";
import styles from "./login.module.css";

export const Login = () => {
  return (
    <div className={styles.page}>
      <nav>
        <Link to="/">Home</Link>
      </nav>
      Login
    </div>
  );
};
