import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";
import { useRef } from "react";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  zoomPlugin
);

const COLORS = [
  "rgb(75, 192, 192)",
  "rgb(255, 159, 64)",
  "rgb(153, 102, 255)",
];

function createGradient(ctx, chartArea, color) {
  const gradient = ctx.createLinearGradient(
    0,
    chartArea.bottom,
    0,
    chartArea.top
  );
  gradient.addColorStop(0, color.replace("rgb", "rgba").replace(")", ", 0.0)"));
  gradient.addColorStop(1, color.replace("rgb", "rgba").replace(")", ", 0.4)"));
  return gradient;
}

function ElectricityChart({ days = [], activeDayIndex = -1 }) {
  const chartRef = useRef(null);

  // Labels från första dagen (heltimmar)
  const firstDay = days[0];
  let labels = [];

  if (firstDay && firstDay.prices) {
    labels = firstDay.prices
      .filter((p) => p.time.endsWith(":00"))
      .map((p) => p.time);
  }

  const buildData = () => {
    const chart = chartRef.current;

    // Första rendern → chartArea finns inte ännu
    if (!chart || !chart.chartArea) {
      return {
        labels,
        datasets: days.map((day) => ({
          label: day.date,
          data: [],
        })),
      };
    }

    const { ctx, chartArea } = chart;
    const datasets = [];

    days.forEach((day, index) => {
      if (activeDayIndex !== -1 && activeDayIndex !== index) return;

      const color = COLORS[index % COLORS.length];

      const filteredPrices = day.prices.filter((p) =>
        p.time.endsWith(":00")
      );

      const values = filteredPrices.map((p) => Number(p.price));

      const backgroundColor = createGradient(ctx, chartArea, color);

      datasets.push({
        label: `${day.date}`,
        data: values,
        borderColor: color,
        backgroundColor,
        tension: 0.3,
        pointRadius: 0,
        borderWidth:
          activeDayIndex === index || activeDayIndex === -1 ? 2 : 1,
      });
    });

    return { labels, datasets };
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Elpriser (3 dagar framåt)",
        font: { size: 18 },
      },
      zoom: {
        zoom: { wheel: { enabled: true }, pinch: { enabled: true }, mode: "x" },
        pan: { enabled: true, mode: "x" },
      },
    },
    scales: {
      x: { ticks: { autoSkip: true, maxRotation: 0 } },
      y: {
        beginAtZero: false,
        title: { display: true, text: "Öre per kWh" },
      },
    },
  };

  return (
    <div
  style={{
    width: "100%",
    maxWidth: "900px",
    height: "300px",
    margin: "40px auto",
    padding: "0 20px",
    boxSizing: "border-box",
  }}
>

      {days.length === 0 ? (
        <p>Hämtar elpriser...</p>
      ) : (
        <Line ref={chartRef} data={buildData()} options={options} />
      )}
    </div>
  );
}

export default ElectricityChart;
