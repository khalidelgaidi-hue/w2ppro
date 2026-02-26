import { useState } from "react";
import { apiPost } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddAppliance() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    watt: 0,
    active: true,
    alwaysOn: false
  });

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await apiPost("/appliances", form);
    navigate("/settings/appliances");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1>Lägg till apparat</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Namn:
          <input
            type="text"
            value={form.name}
            onChange={e => handleChange("name", e.target.value)}
          />
        </label>

        <label>
          Effekt (W):
          <input
            type="number"
            value={form.watt}
            onChange={e => handleChange("watt", Number(e.target.value))}
          />
        </label>

        <label>
          Aktiv:
          <input
            type="checkbox"
            checked={form.active}
            onChange={e => handleChange("active", e.target.checked)}
          />
        </label>

        <label>
          Alltid på:
          <input
            type="checkbox"
            checked={form.alwaysOn}
            onChange={e => handleChange("alwaysOn", e.target.checked)}
          />
        </label>

        <button type="submit">Spara</button>
      </form>

      <button onClick={() => navigate("/settings/appliances")}>
        Tillbaka
      </button>
    </div>
  );
}
