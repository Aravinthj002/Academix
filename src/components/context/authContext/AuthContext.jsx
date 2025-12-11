/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
import axios from "axios";
import { createContext, useState } from "react";
import { BaseUrl } from "../courseContext/CourseContext";

export const authContextApi = createContext();

const AuthProvider = ({ children }) => {
  let [role, setRole] = useState("");
  let isAuth = sessionStorage?.getItem("data");
  const login = async (email, password, navigate) => {
    try {
      const { data } = await axios.get(`${BaseUrl}user`);
      const singleUser = data?.find((user) => user.email === email);

      if (singleUser) {
        if (singleUser.password === password) {
          sessionStorage.setItem("data", singleUser.role);
          navigate("/showCourse");
          setRole(singleUser.role);
        } else {
          console.log("Password incorrect");
        }
      } else {
        console.log("User not found");
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const createUser = async (userData) => {
    try {
      await axios.post(`${BaseUrl}user`, userData);
    } catch (error) {
      console.error("User creation failed:", error);
    }
  };

  return (
    <authContextApi.Provider value={{ login, createUser, role, isAuth }}>
      {children}
    </authContextApi.Provider>
  );
};

export default AuthProvider;
