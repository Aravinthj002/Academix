import { useContext, useState } from "react";
import { authContextApi } from "../../context/authContext/AuthContext";
import styles from "./Login.module.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  let { login } = useContext(authContextApi);
  let [details, setDetails] = useState({
    email: "",
    password: "",
  });

  let { email, password } = details;

  let handleChange = (e) => {
    let { name, value } = e.target;
    setDetails({ ...details, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    login(email, password,navigate);
    setDetails({
      email: "",
      password: "",
    });
  };

  return (
    <section className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.title}>Login</h2>
        <article className={styles.inputGroup}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your Email"
            name="email"
            value={email}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </article>
        <article className={styles.inputGroup}>
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your Password"
            name="password"
            value={password}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </article>
        <article>
          <button type="submit" className={styles.button}>Login</button>
        </article>
      </form>
    </section>
  );
};

export default Login;
