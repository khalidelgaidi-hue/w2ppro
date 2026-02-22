import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ChartContainer from "./components/ChartContainer";
import Elpris from "./pages/Elpris";
import Produktion from "./pages/Produktion";
import Konsumtion from "./pages/Konsumtion";
import Rekommendationer from "./pages/Rekommendationer";
import Settings from "./pages/Settings";
import SettingsProduktion from "./pages/SettingsProduktion";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<ChartContainer />} />
        <Route path="/elpris" element={<Elpris />} />
        <Route path="/produktion" element={<Produktion />} />
        <Route path="/konsumtion" element={<Konsumtion />} />
        <Route path="/rekommendationer" element={<Rekommendationer />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/produktion" element={<SettingsProduktion />} />

      </Routes>
    </Router>
  );
}
