import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/auth/me")
      .then(res => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  if (!localStorage.getItem("token")) {
    return <div style={{ textAlign: "center" }}>Please login to view dashboard.</div>;
  }

  return (
    <div>
      <h2>My Dashboard</h2>
      {user ? (
        <div className="card">
          <h3>{user.name}</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p>Welcome to your dashboard. (This is a simple demo page.)</p>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
}
