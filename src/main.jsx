import { createRoot } from "react-dom/client";
import App from "./App";
import { RouterProvider } from "react-router-dom";
import router from "./components/routes/Routes";
import "../global.css";
import AuthProvider from "./components/context/authContext/AuthContext";
import TrainerProvider from "./components/context/trainerContext/TrainerContext";
import CourseProvider from "./components/context/courseContext/CourseContext";

createRoot(document.getElementById("root")).render(
  <CourseProvider>
    <TrainerProvider>
      <AuthProvider>
        <RouterProvider router={router}>
          <App />
        </RouterProvider>
      </AuthProvider>
    </TrainerProvider>
  </CourseProvider>
);
