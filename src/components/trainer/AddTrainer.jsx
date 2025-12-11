import { useContext, useState } from "react";
import styles from "./FormHandler.module.css";
import { trainerContextApi } from "../context/trainerContext/TrainerContext";
import { useLocation, useNavigate } from "react-router-dom";

const AddTrainer = () => {
  let { state } = useLocation();
  console.log(state);
  let navigate = useNavigate();
  let { createTrainer, updateTrainerDetails, fetchTrainer } =
    useContext(trainerContextApi);
  const [formData, setFormData] = useState({
    name: state?.name || "",
    skill: state?.skill || "",
    experience: state?.experience || "",
    designation: state?.designation || "",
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
    navigate("/trainer");
    state
      ? (updateTrainerDetails(state.trainerId, formData), fetchTrainer())
      : createTrainer(formData);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        {state ? "Update Trainer Data" : "Add Trainer"}
      </h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="skill" className={styles.label}>
            Skill:
          </label>
          <input
            type="text"
            id="skill"
            name="skill"
            value={formData.skill}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="experience" className={styles.label}>
            Experience (years):
          </label>
          <input
            type="number"
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="designation" className={styles.label}>
            Designation:
          </label>
          <input
            type="text"
            id="designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>
        <button type="submit" className={styles.button}>
          {state ? "Update Data" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AddTrainer;
