/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
import axios from "axios";
import { createContext, useState } from "react";

export let trainerContextApi = createContext();
let BaseUrl = "http://ARAVINTH:8080/";

let TrainerProvider = ({ children }) => {
  let [trainerDetails, setTrainerDetails] = useState({
    trainer: [],
    singleTrainer: "",
  });

  let { trainer, singleTrainer } = trainerDetails;

  // ! Get the trainer details
  let fetchTrainer = async () => {
    try {
      let { data } = await axios.get(`${BaseUrl}trainer`);
      setTrainerDetails({ ...trainerDetails, trainer: data });
    } catch (error) {
      console.log(error);
    }
  };

  // ! get the single trainer details

  let singleTrainerDetails = (id) => {
    let data = trainer.find((value) => value.id === id);
    setTrainerDetails(data);
  };

  // ! Add the trainer details

  let createTrainer = async (data) => {
    try {
      await axios.post(`${BaseUrl}trainer`, data);
    } catch (error) {
      console.log(error);
    }
  };

  // ! update the trainer details

  let updateTrainerDetails = async (id, data) => {
    try {
      await axios.put(`${BaseUrl}trainer/${id}`, data);
    } catch (error) {
      console.log(error);
    }
  };

  // ! Delete the trainer details

  let deleteTrainer = async (id) => {
    try {
      let { data } = await axios.delete(`${BaseUrl}trainer/${id}`);
      console.log(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <trainerContextApi.Provider
      value={{
        trainer,
        singleTrainer,
        fetchTrainer,
        createTrainer,
        updateTrainerDetails,
        deleteTrainer,
        singleTrainerDetails,
        setTrainerDetails,
        trainerDetails,
      }}
    >
      {children}
    </trainerContextApi.Provider>
  );
};

export default TrainerProvider;
