import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import CreateEmp from "../pages/CreateEmp";
import AllEmp from "../pages/AllEmp";
import PrivateRoute from "../privateRoute/PrivateRoute";
import EditEmp from "../pages/EditEmp";

export const myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },

  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/create-emp",
    element: (
      <PrivateRoute>
        <CreateEmp />
      </PrivateRoute>
    ),
  },
  {
    path: "/all-emp",
    element: (
      <PrivateRoute>
        <AllEmp />
      </PrivateRoute>
    ),
  },
  {
    path: "edit-emp/:id",  //dynamic routes
    element: <EditEmp />,
  },
]);
