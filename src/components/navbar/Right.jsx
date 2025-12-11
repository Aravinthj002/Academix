import { useContext } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Right.module.css";
import { authContextApi } from "../context/authContext/AuthContext";

const Right = () => {
  let { role, isAuth } = useContext(authContextApi);
  let logOut = () => {
    sessionStorage.removeItem("data");
    location.reload();
  };

  let admin = () => {
    return (
      <>
        <li className={styles.navItem}>
          <NavLink to="/createCourse">Create Course</NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink to="/addTrainer">Add Trainer</NavLink>
        </li>
      </>
    );
  };

  let login = () => {
    return (
      <>
        <li className={styles.navItem}>
          <NavLink to="/login">Login</NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink to="/register">Register</NavLink>
        </li>
      </>
    );
  };

  return (
    <article className={styles.navContainer}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <NavLink to="/showCourse">Courses</NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink to="/trainer">Trainers</NavLink>
        </li>
        {role === "admin" && admin()}
        {isAuth ? (
          <li>
            <button className={styles.button} onClick={logOut}>
              Logout
            </button>
          </li>
        ) : (
          login()
        )}
      </ul>
    </article>
  );
};

export default Right;
