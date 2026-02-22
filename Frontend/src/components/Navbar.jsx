import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ChartContainer from "./components/ChartContainer";
import Elpris from "./Elpris";
import Produktion from "./Produktion";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<ChartContainer />} />
        <Route path="/elpris" element={<Elpris />} />
        <Route path="/produktion" element={<Produktion />} />
      </Routes>
    </Router>
  );
}
