import { createBrowserRouter } from "react-router-dom";
import App from "./../../App";
import Trainer from "../trainer/Trainer";
import CreateCourse from "../courses/CreateCourse";
import ShowCourse from "../courses/ShowCourse";
import LoginContainer from "../auth/login/LoginContainer";
import RegisterContainer from "../auth/register/RegisterContainer";
import TrainerForm from "./../trainer/TrainerForm";
import ShowTrainer from "../trainer/ShowTrainer";
import SingleCourse from "../courses/SingleCourse";
import HomePage from "../homePage/HomePage";

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/login",
        element: <LoginContainer />,
      },
      {
        path: "/register",
        element: <RegisterContainer />,
      },
      {
        path: "/trainer",
        element: <Trainer />,
      },
      {
        path: "/addTrainer",
        element: <TrainerForm />,
      },
      {
        path: "showTrainer",
        element: <ShowTrainer />,
      },
      {
        path: "/createCourse",
        element: <CreateCourse />,
      },
      {
        path: "/showCourse",
        element: <ShowCourse />,
      },
      {
        path: "/singleCourse",
        element: <SingleCourse />,
      },
    ],
  },
]);

export default router;
