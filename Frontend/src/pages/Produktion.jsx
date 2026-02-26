import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function Produktion() {
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);

  const fetchForecast = async () => {
    try {
      const res = await fetch("/api/smhi-forecast");
      const data = await res.json();

      if (!data || !data.timeSeries) {
        setError("Kunde inte hämta SMHI-data.");
        return;
      }

      setForecast(data.timeSeries.slice(0, 24));
    } catch (err) {
      console.error(err);
      setError("Fel vid hämtning av SMHI-data.");
    }
  };

  useEffect(() => {
    fetchForecast();
  }, []);

  if (error) return <h1>{error}</h1>;
  if (!forecast) return <h1>Laddar produktionsdata...</h1>;

  const hours = forecast.map((f) =>
    new Date(f.validTime).getHours().toString().padStart(2, "0")
  );

  const solar = forecast.map((f) => {
    const p = f.parameters.find((p) => p.name === "ssrd");
    return p ? p.values[0] : 0;
  });

  const wind = forecast.map((f) => {
    const p = f.parameters.find((p) => p.name === "ws");
    return p ? p.values[0] : 0;
  });

  const solarProduction = solar.map((w) => (w / 1000) * 1.5);
  const windProduction = wind.map((m) => m * 0.3);

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>Produktion</h1>
      <p>Sol- och vindproduktion baserat på SMHI:s prognos.</p>

      <Line
        data={{
          labels: hours,
          datasets: [
            {
              label: "Solproduktion (kWh)",
              data: solarProduction,
              borderColor: "rgb(255, 165, 0)",
              backgroundColor: "rgba(255, 165, 0, 0.3)",
              tension: 0.3,
            },
            {
              label: "Vindproduktion (kWh)",
              data: windProduction,
              borderColor: "rgb(0, 123, 255)",
              backgroundColor: "rgba(0, 123, 255, 0.3)",
              tension: 0.3,
            },
          ],
        }}
        options={{ responsive: true }}
      />
    </div>
  );
}
