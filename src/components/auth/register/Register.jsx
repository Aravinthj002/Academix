import { useContext, useState } from "react";
import { authContextApi } from "../../context/authContext/AuthContext";
import styles from "./Register.module.css";

const Register = () => {
  let { createUser } = useContext(authContextApi);
  let [details, setDetails] = useState({
    email: "",
    password: "",
    role: "",
  });

  let { email, password, role } = details;

  let handleChange = (e) => {
    let { name, value } = e.target;
    setDetails({ ...details, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    createUser(details);
    setDetails({
      email: "",
      password: "",
      role: "",
    });
  };

  return (
    <section className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.title}>Register</h2>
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
        <article className={styles.inputGroup}>
          <label>Role</label>
          <div className={styles.radioGroup}>
            <label>
              <input
                type="radio"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={handleChange}
              />
              Admin
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="user"
                checked={role === "user"}
                onChange={handleChange}
              />
              User
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="trainer"
                checked={role === "trainer"}
                onChange={handleChange}
              />
              Trainer
            </label>
          </div>
        </article>
        <article>
          <button type="submit" className={styles.button}>
            Register
          </button>
        </article>
      </form>
    </section>
  );
};

export default Register;
