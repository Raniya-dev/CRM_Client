import ReactDOM from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import RootLayout from "./layout/RootLayout";

import Login from "./component/Login";
import Signup from "./component/Signup";
import Dashboard from "./component/Dashboard";
import AddCustomer from "./component/AddCustomer";
import EditCustomer from "./component/EditCustomer";
import CustomerDetails from "./component/CustomerDetails";

import ProtectRoute from "./auth/ProtectRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,

    children: [
      {
        path:"/",
        element: <Login />,
      },

      {
        path: "signup",
        element: <Signup />,
      },

      {
        path: "dashboard",
        element: (
          <ProtectRoute>
            <Dashboard />
          </ProtectRoute>
        ),
      },

      {
        path: "addcustomer",
        element: (
          <ProtectRoute>
            <AddCustomer />
          </ProtectRoute>
        ),
      },

      {
        path: "editcustomer/:id",
        element: (
          <ProtectRoute>
            <EditCustomer />
          </ProtectRoute>
        ),
      },

      {
        path: "customer/:id",
        element: (
          <ProtectRoute>
            <CustomerDetails />
          </ProtectRoute>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
