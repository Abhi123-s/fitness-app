import { useEffect, useState } from "react";
import API from "../api";
import Card from "../components/Card";

export default function Plans() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    API.get("/plans").then(res => setPlans(res.data));
  }, []);

  return (
    <>
      <h2>Membership Plans</h2>
      <div className="grid">
        {plans.map(p => (
          <Card key={p._id} title={p.name} subtitle={`${p.duration} • ₹${p.price}`}>
            <p>{p.description}</p>
            <button className="btn">Choose</button>
          </Card>
        ))}
      </div>
    </>
  );
}
