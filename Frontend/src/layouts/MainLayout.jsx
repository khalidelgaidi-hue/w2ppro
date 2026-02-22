import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          gap: "1.5rem",
          padding: "1rem 2rem",
          background: "#f5f5f5",
          borderBottom: "1px solid #ddd",
          fontSize: "1.1rem",
        }}
      >
        <Link to="/elpris">Elpris</Link>
        <Link to="/produktion">Produktion</Link>
        <Link to="/konsumtion">Konsumtion</Link>
        <Link to="/rekommendationer">Rekommendationer</Link>
        <Link to="/settings">Inställningar</Link>
      </nav>

      {/* SIDINNEHÅLL */}
      <div style={{ padding: "2rem", flex: 1 }}>
        <Outlet />
      </div>

    </div>
  );
}
