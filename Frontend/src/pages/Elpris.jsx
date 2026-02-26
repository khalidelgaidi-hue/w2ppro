import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Elpris() {
  const [prices, setPrices] = useState([]);
  const [area, setArea] = useState("SE3");
  const [error, setError] = useState(null);
  const [date, setDate] = useState(null);

  const fetchPrices = async () => {
    try {
      // ⭐ KORREKT BACKEND-URL
      const res = await fetch(`/api/prices?area=${area}`);

      const json = await res.json();

      if (!json || !json.prices || json.prices.length === 0) {
        setError("Inga elpriser finns ännu.");
        setPrices([]);
        return;
      }

      setError(null);
      setDate(json.date);

      setPrices(
        json.prices.map((p) => ({
          time: p.time_start.slice(11, 16),
          price: Math.round(p.SEK_per_kWh * 100),
        }))
      );
    } catch (err) {
      console.error(err);
      setError("Fel vid hämtning av elpriser.");
      setPrices([]);
    }
  };

  useEffect(() => {
    fetchPrices();
  }, [area]);

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>Elpriser</h1>

      {date && (
        <p style={{ marginTop: "-10px", marginBottom: "20px", color: "#555" }}>
          Datum: <strong>{date}</strong>
        </p>
      )}

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <div>
          <label>Elområde:</label>
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="SE1">SE1</option>
            <option value="SE2">SE2</option>
            <option value="SE3">SE3</option>
            <option value="SE4">SE4</option>
          </select>
        </div>
      </div>

      {error && <h2>{error}</h2>}
      {!error && prices.length === 0 && <p>Laddar priser...</p>}

      {prices.length > 0 && (
        <div style={{ width: "100%", height: 350 }}>
          <ResponsiveContainer>
            <LineChart data={prices}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#007bff"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}