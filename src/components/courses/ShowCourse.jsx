import { useContext, useEffect } from "react";
import { courseContextApi } from "../context/courseContext/CourseContext";
import styles from "../trainer/Trainer.module.css";
import { authContextApi } from "../context/authContext/AuthContext";
import { NavLink } from "react-router-dom";

const ShowCourse = () => {
  let { courses, deleteCourse, fetchCourses } = useContext(courseContextApi);
  let { isAuth } = useContext(authContextApi);
  useEffect(() => {
    fetchCourses();
  }, [courses.length]);

  let du = (course) => {
    if (isAuth === "admin") {
      return (
        <>
          <NavLink
            className={`${styles.button} ${styles.updateBtn}`}
            state={course}
            to="/createCourse"
          >
            Update
          </NavLink>
          <button
            className={`${styles.button} ${styles.deleteBtn}`}
            onClick={() => {
              deleteCourse(course.courseId);
            }}
          >
            Delete
          </button>
        </>
      );
    } else if (isAuth === "trainer") {
      return (
        <NavLink
          className={`${styles.button} ${styles.updateBtn}`}
          state={course}
          to="/addTrainer"
        >
          Update
        </NavLink>
      );
    }
  };

  return (
    <section className={styles.container}>
      {courses.map((value) => (
        <div key={value.id} className={styles.card}>
          <h2 className={styles.trainerName}>Course Name: {value.course}</h2>
          <p className={styles.skill}>Description: {value.description}</p>

          <div className={styles.buttonGroup}>
            <button className={`${styles.button} ${styles.viewBtn}`}>
              <NavLink
                to={isAuth ? "/singleCourse" : "/login"}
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

export default ShowCourse;
