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

export default function ElprisGraf() {
  const [prices, setPrices] = useState(null);
  const [error, setError] = useState(null);

  const fetchPrices = async () => {
    try {
      const res = await fetch("/api/prices?area=SE3");
      const data = await res.json();

      if (!data || !data.prices || data.prices.length === 0) {
        setError("Inga elpriser kunde hämtas.");
        return;
      }

      setPrices(data.prices);
    } catch (err) {
      console.error(err);
      setError("Fel vid hämtning av elpriser.");
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  if (error) return <h1>{error}</h1>;
  if (!prices) return <h1>Laddar elpriser...</h1>;

  // Tider (HH:MM)
  const labels = prices.map((p) =>
    new Date(p.time_start).toLocaleTimeString("sv-SE", {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

  // SEK per kWh
  const values = prices.map((p) => p.SEK_per_kWh);

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>Elpris (SE3)</h1>
      <Line
        data={{
          labels,
          datasets: [
            {
              label: "SEK per kWh",
              data: values,
              borderColor: "rgb(0, 150, 255)",
              backgroundColor: "rgba(0, 150, 255, 0.3)",
              tension: 0.3,
            },
          ],
        }}
        options={{
          responsive: true,
          scales: {
            y: {
              title: { display: true, text: "SEK/kWh" },
            },
            x: {
              title: { display: true, text: "Tid" },
            },
          },
        }}
      />
    </div>
  );
}