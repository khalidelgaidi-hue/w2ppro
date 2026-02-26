// SettingsHome.jsx
import { Link } from "react-router-dom";

export default function SettingsHome() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1>Inställningar</h1>
      <p>Välj vilken typ av inställningar du vill ändra.</p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "2rem",
        }}
      >
        <Link
          to="produktion"
          style={{
            padding: "1rem",
            background: "#e8e8e8",
            borderRadius: "8px",
            textAlign: "center",
            textDecoration: "none",
            color: "black",
            fontSize: "1.2rem",
          }}
        >
          Produktionsutrustning
        </Link>

        <Link
          to="appliances"
          style={{
            padding: "1rem",
            background: "#e8e8e8",
            borderRadius: "8px",
            textAlign: "center",
            textDecoration: "none",
            color: "black",
            fontSize: "1.2rem",
          }}
        >
          Hushållsapparater
        </Link>
      </div>
    </div>
  );
}
