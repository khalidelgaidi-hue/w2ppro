import { useEffect, useState } from "react";
import { apiGet, apiDelete } from "../services/api";
import { useNavigate } from "react-router-dom";
import ApplianceCard from "../components/ApplianceCard";

export default function Appliances() {
  const [appliances, setAppliances] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name"); // name | watt | active
  const [filter, setFilter] = useState("all"); // all | active | inactive | alwaysOn

  const navigate = useNavigate();

  /* ----------------------------------------------------
     Hämta apparater
  ---------------------------------------------------- */
  useEffect(() => {
    apiGet("/appliances").then(setAppliances);
  }, []);

  /* ----------------------------------------------------
     Ta bort apparat
  ---------------------------------------------------- */
  const handleDelete = async id => {
    await apiDelete(`/appliances/${id}`);
    setAppliances(prev => prev.filter(a => a.id !== id));
  };

  /* ----------------------------------------------------
     Sökning
  ---------------------------------------------------- */
  const filtered = appliances.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ----------------------------------------------------
     Filtrering
  ---------------------------------------------------- */
  const filteredAndSorted = filtered
    .filter(a => {
      if (filter === "active") return a.active;
      if (filter === "inactive") return !a.active;
      if (filter === "alwaysOn") return a.alwaysOn;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "watt") return a.watt - b.watt;
      if (sortBy === "active") return Number(b.active) - Number(a.active);
      return 0;
    });

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
      <h1>Hushållsapparater</h1>

      {/* ----------------------------------------------------
         Sök + sortering + filter
      ---------------------------------------------------- */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "20px",
          flexWrap: "wrap"
        }}
      >
        <input
          type="text"
          placeholder="Sök apparat..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: "8px", flex: "1" }}
        />

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="name">Sortera: Namn</option>
          <option value="watt">Sortera: Watt</option>
          <option value="active">Sortera: Aktiv</option>
        </select>

        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="all">Alla</option>
          <option value="active">Endast aktiva</option>
          <option value="inactive">Endast inaktiva</option>
          <option value="alwaysOn">Alltid på</option>
        </select>

        <button
          onClick={() => navigate("/settings/appliances/add")}
          style={{ padding: "8px 16px" }}
        >
          + Lägg till apparat
        </button>
      </div>

      {/* ----------------------------------------------------
         Grid-layout
      ---------------------------------------------------- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "16px"
        }}
      >
        {filteredAndSorted.map(a => (
          <ApplianceCard
            key={a.id}
            appliance={a}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
