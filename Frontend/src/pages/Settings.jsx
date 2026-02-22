import { Link } from "react-router-dom";

export default function Settings() {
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
          to="/settings/produktion"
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
          Produktion
        </Link>

        <Link
          to="/settings/konsumtion"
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
          Konsumtion
        </Link>
      </div>
    </div>
  );
}
