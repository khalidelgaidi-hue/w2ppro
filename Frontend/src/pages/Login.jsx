import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Login</h1>
      <button onClick={() => navigate("/elpris")}>Gå vidare</button>
    </div>
  );
}
