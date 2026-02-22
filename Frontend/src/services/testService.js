import { API_URL } from "../config/api";

export async function testConnection() {
  const res = await fetch(`${API_URL}/status`);
  return res.json();
}
