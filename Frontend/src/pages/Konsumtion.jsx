import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip
);

export default function Konsumtion() {
  const [data, setData] = useState([]);
  const [appliances, setAppliances] = useState([]);

  const [summary, setSummary] = useState({
    total: 0,
    max: 0,
    min: 0,
    avg: 0,
  });

  /* ----------------------------------------------------
     1) Hämta apparater
  ---------------------------------------------------- */
  useEffect(() => {
    fetch("http://localhost:3000/api/appliances")
      .then(res => res.json())
      .then(setAppliances);
  }, []);

  /* ----------------------------------------------------
     2) Hämta dagens konsumtion
  ---------------------------------------------------- */
  useEffect(() => {
    fetchConsumption();
  }, []);

  const fetchConsumption = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/consumption/today");
      const json = await res.json();

      setData(json);
      updateSummary(json);

    } catch (err) {
      console.error("Konsumtionsfel:", err);
    }
  };

  /* ----------------------------------------------------
     3) Baslast
  ---------------------------------------------------- */
  const getBaseLoadKwh = () => {
    if (appliances.length === 0) return 0;

    const active = appliances.filter(a => a.active);
    const alwaysOn = active.filter(a => a.alwaysOn);

    const watt = alwaysOn.reduce((sum, a) => sum + a.watt, 0);
    return watt / 1000;
  };

  const baseLoadKwh = getBaseLoadKwh();

  /* ----------------------------------------------------
     4) Justerad data
  ---------------------------------------------------- */
  const adjustedData = data.map(row => ({
    ...row,
    kwh: row.kwh + baseLoadKwh,
  }));

  /* ----------------------------------------------------
     5) Sammanfattning
  ---------------------------------------------------- */
  const updateSummary = (rawData) => {
    if (!rawData || rawData.length === 0) return;

    const adjusted = rawData.map(r => r.kwh + baseLoadKwh);
    const total = adjusted.reduce((a, b) => a + b, 0);
    const max = Math.max(...adjusted);
    const min = Math.min(...adjusted);
    const avg = total / adjusted.length;

    setSummary({ total, max, min, avg });
  };

  /* ----------------------------------------------------
     6) Graf-data
  ---------------------------------------------------- */
  const chartData = {
    labels: adjustedData.map(d => d.time),
    datasets: [
      {
        label: "Total förbrukning",
        data: adjustedData.map(d => d.kwh),
        borderColor: "#008d7f",
        backgroundColor: "rgba(0, 141, 127, 0.2)",
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 0,
      },
      {
        label: "Baslast",
        data: adjustedData.map(() => baseLoadKwh),
        borderColor: "#999",
        borderDash: [5, 5],
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>Konsumtion</h1>

      {/* ⭐ Sammanfattning */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div className="card">
          <strong>Total</strong>
          <div>{summary.total.toFixed(2)} kWh</div>
        </div>

        <div className="card">
          <strong>Högsta timmen</strong>
          <div>{summary.max.toFixed(2)} kWh</div>
        </div>

        <div className="card">
          <strong>Lägsta timmen</strong>
          <div>{summary.min.toFixed(2)} kWh</div>
        </div>

        <div className="card">
          <strong>Snitt</strong>
          <div>{summary.avg.toFixed(2)} kWh</div>
        </div>
      </div>

      {/* ⭐ Graf (NY) */}
      <div style={{ marginBottom: "20px" }}>
        <Line data={chartData} options={chartOptions} />
      </div>


      {/* ⭐ Länk till inställningar */}
      <div style={{ marginTop: "30px" }}>
        <a
          href="/konsumtionsinstallningar"
          style={{
            display: "inline-block",
            padding: "10px 16px",
            background: "#008d7f",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          Justera inställningar
        </a>
      </div>

      {/* ⭐ Kort-styling */}
      <style>{`
        .card {
          background: #f8f8f8;
          padding: 12px;
          border-radius: 6px;
          text-align: center;
        }
      `}</style>
    </div>
  );
}
