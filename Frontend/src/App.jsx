// App.jsx
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ChartContainer from "./components/ChartContainer";
import Elpris from "./pages/Elpris";
import Produktion from "./pages/Produktion";
import Konsumtion from "./pages/Konsumtion";
import Rekommendationer from "./pages/Rekommendationer";

import Settings from "./pages/Settings";
import SettingsHome from "./pages/SettingsHome";
import SettingsProduktion from "./pages/SettingsProduktion";

import Appliances from "./pages/Appliances";
import AddAppliance from "./pages/AddAppliance";
import EditAppliance from "./pages/EditAppliance";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout><ChartContainer /></Layout>,
  },
  {
    path: "/elpris",
    element: <Layout><Elpris /></Layout>,
  },
  {
    path: "/produktion",
    element: <Layout><Produktion /></Layout>,
  },
  {
    path: "/konsumtion",
    element: <Layout><Konsumtion /></Layout>,
  },
  {
    path: "/rekommendationer",
    element: <Layout><Rekommendationer /></Layout>,
  },

  // ⭐ SETTINGS SOM LAYOUT ROUTE
  {
    path: "/settings",
    element: <Layout><Settings /></Layout>,
    children: [
      { index: true, element: <SettingsHome /> }, // ← visar knapparna
      { path: "produktion", element: <SettingsProduktion /> },
      { path: "appliances", element: <Appliances /> },
      { path: "appliances/add", element: <AddAppliance /> },
      { path: "appliances/:id", element: <EditAppliance /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}