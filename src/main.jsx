import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import FormCourse from "./pages/FormCourse.jsx";
import FormUpdateCourse from "./pages/FormUpdateCourse.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/form-course",
    element: <FormCourse />,
  },
  {
    path: "/form-update-course/:id",
    element: <FormUpdateCourse />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
