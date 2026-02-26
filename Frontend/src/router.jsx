import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/Login";
import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Elpris from "./pages/Elpris";
import Produktion from "./pages/Produktion";
import Konsumtion from "./pages/Konsumtion";
import Rekommendationer from "./pages/Rekommendationer";

import Settings from "./pages/Settings";
import SettingsHome from "./pages/SettingsHome";
import SettingsProduktion from "./pages/SettingsProduktion";
import SettingsKonsumtion from "./pages/SettingsKonsumtion";

import Appliances from "./pages/Appliances";
import AddAppliance from "./pages/AddAppliance";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "elpris", element: <Elpris /> },
      { path: "produktion", element: <Produktion /> },
      { path: "konsumtion", element: <Konsumtion /> },
      { path: "rekommendationer", element: <Rekommendationer /> },

      // ⭐ SETTINGS MED INDEX-ROUTE
      {
        path: "settings",
        element: <Settings />,
        children: [
          { index: true, element: <SettingsHome /> }, // ← KNAPPARNA
          { path: "produktion", element: <SettingsProduktion /> },
          { path: "konsumtion", element: <SettingsKonsumtion /> },

          // ⭐ APPLIANCES
          { path: "appliances", element: <Appliances /> },
          { path: "appliances/add", element: <AddAppliance /> },
        ],
      },
    ],
  },
]);

export default router;