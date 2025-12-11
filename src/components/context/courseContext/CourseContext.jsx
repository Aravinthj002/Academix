/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
import axios from "axios";
import { createContext, useState } from "react";

export let courseContextApi = createContext();

export let BaseUrl = "http://ARAVINTH:8080/";

let CourseProvider = ({ children }) => {
  let [courseDetails, setCourseDetails] = useState({
    courses: [],
    singleCourse: null, // Initialize as null
  });

  let { courses, singleCourse } = courseDetails;

  // ! Get the course details
  let fetchCourses = async () => {
    try {
      let { data } = await axios.get(`${BaseUrl}courses`); // Updated URL
      setCourseDetails({ ...courseDetails, courses: data });
    } catch (error) {
      console.error("Error fetching courses:", error); // More specific error message
    }
  };

  // ! Get single course details
  let fetchSingleCourse = async (id) => {
    // Changed to async
    try {
      const { data } = await axios.get(`${BaseUrl}courses/${id}`);
      setCourseDetails({ ...courseDetails, singleCourse: data });
    } catch (error) {
      console.error("Error fetching single course:", error);
    }
  };

  // ! Add a new course
  let createCourse = async (courseData) => {
    try {
      const { data } = await axios.post(`${BaseUrl}courses`, courseData);
      setCourseDetails({ ...courseDetails, courses: [...courses, data] }); // Update the state with the new course
      return data; // Return the created course data
    } catch (error) {
      console.error("Error creating course:", error);
      throw error; // Re-throw the error to be handled by the component
    }
  };

  // ! Update course details
  let updateCourse = async (id, courseData) => {
    try {
      const { data } = await axios.put(`${BaseUrl}courses/${id}`, courseData);
      setCourseDetails({
        ...courseDetails,
        courses: courses.map((course) => (course.id === id ? data : course)), // Update in state
      });
      return data; // Return the updated data
    } catch (error) {
      console.error("Error updating course:", error);
      throw error;
    }
  };

  // ! Delete a course
  let deleteCourse = async (id) => {
    try {
      await axios.delete(`${BaseUrl}courses/${id}`);
      setCourseDetails({
        ...courseDetails,
        courses: courses.filter((course) => course.id !== id),
      });
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  return (
    <courseContextApi.Provider
      value={{
        courses,
        singleCourse,
        fetchCourses,
        fetchSingleCourse, // Added fetchSingleCourse
        createCourse,
        updateCourse,
        deleteCourse,
        setCourseDetails,
        courseDetails,
      }}
    >
      {children}
    </courseContextApi.Provider>
  );
};

export default CourseProvider;
