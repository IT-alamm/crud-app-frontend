import { RouterProvider } from "react-router-dom";
import "./App.css";
import { Toaster } from "react-hot-toast";
import { myRoutes } from "./routes/Routing";

function App() {
  return (
    <>
      <RouterProvider router={myRoutes} />
      <Toaster />
    </>
  );
}

export default App;
