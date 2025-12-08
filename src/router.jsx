import { createBrowserRouter } from "react-router-dom";
import Dashboard from "./Routes/Dashboard.jsx";
import SignIn from "./Components/SignIn.jsx";
import Header from "./Components/Header.jsx";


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