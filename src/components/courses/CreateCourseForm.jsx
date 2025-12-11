import { useContext, useState } from "react";
import styles from "./AddCourse.module.css";
import { courseContextApi } from "../context/courseContext/CourseContext";
import { useLocation, useNavigate } from "react-router-dom";

const CreteCourseForm = () => {
  let { createCourse, updateCourse, fetchCourses } =
    useContext(courseContextApi);
  let { state } = useLocation();
  let navigate = useNavigate();
  const [formData, setFormData] = useState({
    course: state?.course || "",
    duration: state?.duration || "",
    price: state?.price || "",
    description: state?.description || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/showCourse");
    state
      ? (updateCourse(state.courseId, formData), fetchCourses())
      : createCourse(formData);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        {state ? "Update Course" : "Add Course"}
      </h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="course" className={styles.label}>
            Course Name:
          </label>
          <input
            type="text"
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="duration" className={styles.label}>
            Duration (days):
          </label>
          <input
            type="number"
            id="duration"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="price" className={styles.label}>
            Price (INR):
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.label}>
            Description:
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            className={styles.textarea}
          />
        </div>
        <button type="submit" className={styles.button}>
          {state ? "Update Course" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default CreteCourseForm;
