import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/Login";
import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Elpris from "./pages/Elpris";
import Produktion from "./pages/Produktion";
import Konsumtion from "./pages/Konsumtion";
import Rekommendationer from "./pages/Rekommendationer";
import Settings from "./pages/Settings";
import SettingsProduktion from "./pages/SettingsProduktion";
import SettingsKonsumtion from "./pages/SettingsKonsumtion"; // skapa denna om du inte har den

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />, // Ingen navbar på login
  },
  {
    element: <MainLayout />, // Navbar på alla andra sidor
    children: [
      { index: true, element: <Dashboard /> }, // startsida efter login
      { path: "elpris", element: <Elpris /> },
      { path: "produktion", element: <Produktion /> },
      { path: "konsumtion", element: <Konsumtion /> },
      { path: "rekommendationer", element: <Rekommendationer /> },

      // SETTINGS
      { path: "settings", element: <Settings /> },

      // ⭐ DINA SAKNADE ROUTES
      { path: "settings/produktion", element: <SettingsProduktion /> },
      { path: "settings/konsumtion", element: <SettingsKonsumtion /> },
    ],
  },
]);

export default router;
