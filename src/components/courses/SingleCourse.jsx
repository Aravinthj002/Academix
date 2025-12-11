import { useLocation, useNavigate } from "react-router-dom";
import styles from "../trainer/ShowTrainer.module.css";

const SingleCourse = () => {
  let { state } = useLocation();
  let navigate = useNavigate();
  console.log(state);

  let backTrainers = () => {
    navigate("/showCourse");
  };
  return (
    <section className={styles.container}>
      <article className={styles.trainerDetails}>
        <p>Course Name :{state.course}</p>
        <p>Duration:{state.duration}</p>
        <p>Price: {state.price}</p>
        <p>Description{state.description}</p>
        <button onClick={backTrainers} className={styles.backButton}>
          Back To Courses
        </button>
      </article>
    </section>
  );
};

export default SingleCourse;
