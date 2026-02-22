import { useEffect, useState } from "react";

export default function SettingsProduktion() {
  const [settings, setSettings] = useState({
    solar_km: "",
    rotor_diameter_m: "",
    ice_risk: "",
  });

  const [status, setStatus] = useState("");

  // Hämta inställningar från backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/production/settings");
        const data = await res.json();
        setSettings(data);
      } catch (err) {
        console.error("Kunde inte hämta inställningar:", err);
      }
    };

    fetchSettings();
  }, []);

  // Spara ändringar
  const saveSettings = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/production/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          solar_km: settings.solar_km,
          rotor_diameter_m: settings.rotor_diameter_m,
        }),
      });

      if (res.ok) {
        setStatus("Inställningar sparade!");
        setTimeout(() => setStatus(""), 2000);
      } else {
        setStatus("Kunde inte spara inställningar.");
      }
    } catch (err) {
      console.error("Fel vid sparande:", err);
      setStatus("Fel vid sparande.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1>Inställningar – Produktion</h1>

      <div style={{ marginTop: "2rem" }}>
        <label><strong>Solceller (km):</strong></label>
        <input
          type="number"
          value={settings.solar_km}
          onChange={(e) =>
            setSettings({ ...settings, solar_km: e.target.value })
          }
          style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem" }}
        />
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <label><strong>Rotordiameter (m):</strong></label>
        <input
          type="number"
          value={settings.rotor_diameter_m}
          onChange={(e) =>
            setSettings({ ...settings, rotor_diameter_m: e.target.value })
          }
          style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem" }}
        />
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <p><strong>Risk för is:</strong> {settings.ice_risk}</p>
      </div>

      <button
        onClick={saveSettings}
        style={{
          marginTop: "2rem",
          padding: "0.8rem 1.5rem",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "1rem",
        }}
      >
        Spara
      </button>

      {status && (
        <p style={{ marginTop: "1rem", color: "green" }}>
          {status}
        </p>
      )}
    </div>
  );
}