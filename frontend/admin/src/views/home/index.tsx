import { Link } from "react-router-dom";
import styles from "./home.module.css";

export const Home = () => {
  return (
    <div className={styles.page}>
      <nav>
        <Link to="/login">Login</Link>
      </nav>
      Home
    </div>
  );
};
