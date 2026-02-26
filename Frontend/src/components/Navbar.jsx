import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "15px 20px",
        background: "#f5f5f5",
        borderBottom: "1px solid #ddd",
        marginBottom: "20px",
      }}
    >
      <NavLink
        to="/"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/elpris"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Elpris
      </NavLink>

      <NavLink
        to="/produktion"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Produktion
      </NavLink>

      <NavLink
        to="/konsumtion"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Konsumtion
      </NavLink>

      <NavLink
        to="/rekommendationer"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Rekommendationer
      </NavLink>

      <NavLink
        to="/settings"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
          marginLeft: "auto",
        })}
      >
        ⚙️ Inställningar
      </NavLink>
    </nav>
  );
}
