function DaySelector({ days, activeDayIndex, onChange }) {
  if (!days || days.length === 0) return null;

  const labels = ["Idag", "Imorgon", "Om 2 dagar"];

  return (
    <div style={{ marginBottom: "10px" }}>
      <span style={{ marginRight: "10px" }}>Visa:</span>

      <button
        onClick={() => onChange(-1)}
        style={{
          marginRight: "8px",
          padding: "6px 12px",
          borderRadius: "4px",
          border: activeDayIndex === -1 ? "2px solid #4bc0c0" : "1px solid #ccc",
          background: activeDayIndex === -1 ? "#e0f7f7" : "#fff",
          cursor: "pointer",
        }}
      >
        Alla
      </button>

      {days.map((day, index) => (
        <button
          key={day.date}
          onClick={() => onChange(index)}
          style={{
            marginRight: "8px",
            padding: "6px 12px",
            borderRadius: "4px",
            border: activeDayIndex === index ? "2px solid #4bc0c0" : "1px solid #ccc",
            background: activeDayIndex === index ? "#e0f7f7" : "#fff",
            cursor: "pointer",
          }}
        >
          {labels[index] || day.date}
        </button>
      ))}
    </div>
  );
}

export default DaySelector;
