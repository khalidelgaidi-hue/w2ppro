const AREAS = ["SE1", "SE2", "SE3", "SE4"];

function AreaSelector({ selectedArea, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <span style={{ marginRight: "10px" }}>Elområde:</span>
      {AREAS.map((area) => (
        <button
          key={area}
          onClick={() => onChange(area)}
          style={{
            marginRight: "8px",
            padding: "6px 12px",
            borderRadius: "4px",
            border: area === selectedArea ? "2px solid #4bc0c0" : "1px solid #ccc",
            background: area === selectedArea ? "#e0f7f7" : "#fff",
            cursor: "pointer",
          }}
        >
          {area}
        </button>
      ))}
    </div>
  );
}

export default AreaSelector;
