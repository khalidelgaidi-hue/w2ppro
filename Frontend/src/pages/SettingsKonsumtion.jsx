import { useState, useEffect } from "react";

export default function SettingKonsumtion() {
  const [appliances, setAppliances] = useState([]);
  const [cars, setCars] = useState([
    { id: 1, name: "Elbil", battery: 75, active: true },
  ]);

  /* ----------------------------------------------------
     1) Hämta apparater från backend vid start
  ---------------------------------------------------- */
  const loadAppliances = () => {
    fetch("http://localhost:3000/api/appliances")
      .then(res => res.json())
      .then(data => setAppliances(data))
      .catch(err => console.error("Kunde inte hämta apparater:", err));
  };

  useEffect(() => {
    loadAppliances();
  }, []);

  /* ----------------------------------------------------
     2) Toggle – DELETE + CREATE istället för PUT
  ---------------------------------------------------- */
  const toggleAppliance = (appliance) => {
    const newActive = !appliance.active;

    // 1. DELETE
    fetch(`http://localhost:3000/api/appliances/${appliance.id}`, {
      method: "DELETE",
    })
      .then(() => {
        // 2. CREATE (POST)
        return fetch("http://localhost:3000/api/appliances", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: appliance.name,
            watt: appliance.watt,
            active: newActive,
            alwaysOn: appliance.alwaysOn,
          }),
        });
      })
      .then(() => loadAppliances())
      .catch(err => console.error("Kunde inte toggla apparat:", err));
  };

  /* ----------------------------------------------------
     3) Toggle för bil (lokalt, ingen backend)
  ---------------------------------------------------- */
  const toggleCar = (id) => {
    setCars(prev =>
      prev.map(c =>
        c.id === id ? { ...c, active: !c.active } : c
      )
    );
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>Konsumtionsinställningar</h1>

      {/* ⭐ Hushållsapparater */}
      <h2>Hushållsapparater</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {appliances.map(a => (
          <li
            key={a.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
              padding: "8px 0",
              opacity: a.active ? 1 : 0.4,
              borderBottom: "1px solid #ddd",
            }}
          >
            <span>{a.name} – {a.watt} W</span>

            <label className="switch">
              <input
                type="checkbox"
                checked={a.active}
                onChange={() => toggleAppliance(a)}
              />
              <span className="slider"></span>
            </label>
          </li>
        ))}
      </ul>

      {/* ⭐ Bil */}
      <h2>Bil</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {cars.map(c => (
          <li
            key={c.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
              padding: "8px 0",
              opacity: c.active ? 1 : 0.4,
              borderBottom: "1px solid #ddd",
            }}
          >
            <span>{c.name} – {c.battery} kWh</span>

            <label className="switch">
              <input
                type="checkbox"
                checked={c.active}
                onChange={() => toggleCar(c.id)}
              />
              <span className="slider"></span>
            </label>
          </li>
        ))}
      </ul>

      {/* ⭐ Switch-styling */}
      <style>{`
        .switch {
          position: relative;
          display: inline-block;
          width: 46px;
          height: 24px;
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .3s;
          border-radius: 24px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .3s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: #008d7f;
        }

        input:checked + .slider:before {
          transform: translateX(22px);
        }
      `}</style>
    </div>
  );
}