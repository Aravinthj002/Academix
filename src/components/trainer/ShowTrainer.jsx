import { useLocation, useNavigate } from "react-router-dom";
import styles from "./ShowTrainer.module.css"; // Or the name you chose

const ShowTrainer = () => {
  let { state } = useLocation();
  let navigate = useNavigate();
  console.log(state);

  let backTrainers = () => {
    navigate("/trainer");
  };
  return (
    <section className={styles.container}>
      <article className={styles.trainerDetails}>
        <p>Trainer Name :{state.name}</p>
        <p>
          <strong>Skill:</strong> {state.skill}
        </p>{" "}
        <p>Experience: {state.experience}</p>
        <p>Designation{state.designation}</p>
        <button onClick={backTrainers} className={styles.backButton}>
          Back To Trainers
        </button>
      </article>
    </section>
  );
};

export default ShowTrainer;
