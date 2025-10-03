import { useEffect, useState } from "react";
import API from "../api";
import Card from "../components/Card";

export default function Trainers() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    API.get("/trainers").then(res => setTrainers(res.data));
  }, []);

  return (
    <>
      <h2>Trainers</h2>
      <div className="grid">
        {trainers.map(t => (
          <Card key={t._id} title={t.name} subtitle={`${t.specialty} • ${t.experience} yrs`}>
            <p>Specialty: {t.specialty}</p>
            <p>Experience: {t.experience} years</p>
          </Card>
        ))}
      </div>
    </>
  );
}
