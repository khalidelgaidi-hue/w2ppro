import { useEffect, useState } from "react";
import ElectricityChart from "../components/ElectricityChart";

function ChartPage() {
  const [area, setArea] = useState("SE3");
  const [days, setDays] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/electricity/prices/${area}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("RAW DATA:", data);

        // Sortera tiden korrekt
        const sorted = data.sort((a, b) => {
          const [h1, m1] = a.time.split(":").map(Number);
          const [h2, m2] = b.time.split(":").map(Number);
          return h1 - h2 || m1 - m2;
        });

        // Säkerställ att price är ett nummer
        const cleaned = sorted.map((item) => ({
          time: item.time,
          price: Number(item.price),
        }));

        // Skapa days-arrayen som grafen förväntar sig
        const today = new Date().toISOString().split("T")[0];

        setDays([
          {
            date: today,
            prices: cleaned,
          },
        ]);
      })
      .catch((err) => console.error("Fel vid hämtning:", err));
  }, [area]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Elprisgraf</h2>

      <select value={area} onChange={(e) => setArea(e.target.value)}>
        <option value="SE1">SE1</option>
        <option value="SE2">SE2</option>
        <option value="SE3">SE3</option>
        <option value="SE4">SE4</option>
      </select>

      <ElectricityChart days={days} />
    </div>
  );
}

export default ChartPage;
