import { createBrowserRouter } from "react-router-dom";
import Dashboard from "./Routes/Dashboard";
import SignIn from "./Components/SignIn";
import Header from "./Components/Header";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <SignIn />,
  },
  {
    path: "/dashboard",
    element: (<>
      <Header />
      <Dashboard />
    </>),
  }
]);