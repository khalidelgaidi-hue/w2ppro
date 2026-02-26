export default function ApplianceCard({ appliance, onDelete }) {
  return (
    <div
      style={{
        position: "relative",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #dcdcdc",
        background: "#fafafa", // mjuk nyans
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        fontSize: "0.9rem",
        minWidth: "160px"
      }}
    >
      {/* Större rött kryss */}
      <button
        onClick={() => onDelete(appliance.id)}
        style={{
          position: "absolute",
          top: "6px",
          right: "6px",
          background: "transparent",
          border: "none",
          color: "#c62828",
          fontSize: "1.4rem",
          cursor: "pointer",
          padding: 0,
          lineHeight: 1,
          fontWeight: "bold"
        }}
      >
        ×
      </button>

      {/* Namn */}
      <strong style={{ fontSize: "1rem" }}>{appliance.name}</strong>

      {/* Watt */}
      <div style={{ opacity: 0.7, fontSize: "0.85rem" }}>
        {appliance.watt} W
      </div>

      {/* Alltid på – egen rad, diskret och stabil */}
      {appliance.alwaysOn && (
        <div
          style={{
            color: "#008d7f",
            fontWeight: "bold",
            fontSize: "0.8rem",
            marginTop: "2px"
          }}
        >
          Alltid på
        </div>
      )}
    </div>
  );
}