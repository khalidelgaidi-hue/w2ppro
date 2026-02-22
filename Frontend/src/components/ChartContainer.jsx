import { useEffect, useState } from "react";
import ElectricityChart from "./ElectricityChart";
import AreaSelector from "./AreaSelector";
import DaySelector from "./DaySelector";
import { API_BASE_URL } from "../config";

function ChartContainer() {
  const [area, setArea] = useState("SE3");
  const [daysData, setDaysData] = useState([]);
  const [activeDayIndex, setActiveDayIndex] = useState(-1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`${API_BASE_URL}/electricity/prices/${area}`);

        if (!res.ok) {
          throw new Error("Kunde inte hämta data från servern");
        }

        const flatList = await res.json();
        console.log("Platt API-svar:", flatList);

        if (!Array.isArray(flatList) || flatList.length === 0) {
          setDaysData([]);
          setError("Inga data hittades för valt område.");
          return;
        }

        const BLOCK_SIZE = 96;

        const day1 = flatList.slice(0, BLOCK_SIZE);
        const day2 = flatList.slice(BLOCK_SIZE, BLOCK_SIZE * 2);
        const day3 = flatList.slice(BLOCK_SIZE * 2, BLOCK_SIZE * 3);

        const today = new Date();
        const format = (d) => d.toISOString().split("T")[0];

        const days = [];

        if (day1.length > 0) {
          days.push({
            date: format(today),
            area,
            prices: day1,
          });
        }

        if (day2.length > 0) {
          const d2 = new Date(today);
          d2.setDate(today.getDate() + 1);
          days.push({
            date: format(d2),
            area,
            prices: day2,
          });
        }

        if (day3.length > 0) {
          const d3 = new Date(today);
          d3.setDate(today.getDate() + 2);
          days.push({
            date: format(d3),
            area,
            prices: day3,
          });
        }

        setDaysData(days);
        setActiveDayIndex(-1);
      } catch (err) {
        console.error("Fel vid hämtning av elpriser:", err);
        setError("Ett fel uppstod när data hämtades.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [area]);

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "2rem",
        boxSizing: "border-box",
      }}
    >
      <h1 style={{ marginBottom: "1.5rem" }}>Elpriser – {area}</h1>

      {/* Selectors */}
      <div
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          marginBottom: "2rem",
        }}
      >
        <AreaSelector selectedArea={area} onChange={setArea} />

        <div style={{ marginTop: "1.5rem" }}>
          <DaySelector
            days={daysData}
            activeDayIndex={activeDayIndex}
            onChange={setActiveDayIndex}
          />
        </div>
      </div>

      {/* Loader */}
      {loading && (
        <div
          style={{
            padding: "2rem",
            textAlign: "center",
            fontSize: "1.2rem",
            color: "#555",
          }}
        >
          Hämtar data…
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div
          style={{
            padding: "1.5rem",
            background: "#ffe5e5",
            color: "#a30000",
            borderRadius: "8px",
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      {/* Chart */}
      {!loading && !error && daysData.length > 0 && (
        <div
          style={{
            background: "#fff",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <ElectricityChart
            days={daysData}
            activeDayIndex={activeDayIndex}
          />
        </div>
      )}
    </div>
  );
}

export default ChartContainer;
