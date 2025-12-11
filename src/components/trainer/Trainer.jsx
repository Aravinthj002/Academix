import { useContext, useEffect } from "react";
import { trainerContextApi } from "../context/trainerContext/TrainerContext";
import styles from "./Trainer.module.css";
import { authContextApi } from "../context/authContext/AuthContext";
import { NavLink} from "react-router-dom";

const Trainer = () => {
  let { trainer, fetchTrainer, deleteTrainer, setTrainerDetails } =
    useContext(trainerContextApi);
  let { role, isAuth } = useContext(authContextApi);

  useEffect(() => {
    fetchTrainer();
  }, [trainer.length]);

  let du = (trainers) => {
    if (isAuth === "admin") {
      // console.log(trainers);
      return (
        <>
          <NavLink
            className={`${styles.button} ${styles.updateBtn}`}
            state={trainers}
            to="/addTrainer"
          >
            Update
          </NavLink>
          <button
            className={`${styles.button} ${styles.deleteBtn}`}
            onClick={() => {
              (async () => {
                let data = await deleteTrainer(trainers.trainerId);
                setTrainerDetails((preVal) => ({
                  ...preVal,
                  trainer: trainer.filter((val) => val.id != data.id),
                }));
              })();
            }}
          >
            Delete
          </button>
        </>
      );
    } else if (role === "trainer") {
      return (
        <NavLink
          className={`${styles.button} ${styles.updateBtn}`}
          state={trainers}
          to="/addTrainer"
        >
          Update
        </NavLink>
      );
    }
  };

  return (
    <section className={styles.container}>
      {trainer.map((value) => (
        <div key={value.id} className={styles.card}>
          <h2 className={styles.trainerName}>Trainer Name: {value.name}</h2>
          <p className={styles.skill}>Designation: {value.designation}</p>

          <div className={styles.buttonGroup}>
            <button
              className={`${styles.button} ${styles.viewBtn}`}
            >
              <NavLink
                to={isAuth ? "/showTrainer" : "/login"}
                state={isAuth && value}
              >
                View Details
              </NavLink>
            </button>
            {du(value)}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Trainer;
