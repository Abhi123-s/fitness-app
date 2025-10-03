import { useEffect, useState } from "react";
import API from "../api";
import Card from "../components/Card";

export default function Classes() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    API.get("/classes").then(res => setClasses(res.data));
  }, []);

  const handleEnroll = (cls) => {
    // Simple local enroll (demo): store in localStorage
    const enrolled = JSON.parse(localStorage.getItem("enrolled") || "[]");
    enrolled.push({ id: cls._id, title: cls.title });
    localStorage.setItem("enrolled", JSON.stringify(enrolled));
    alert("Enrolled (demo, saved locally)");
  };

  return (
    <>
      <h2>Classes</h2>
      <div className="grid">
        {classes.map(c => (
          <Card key={c._id} title={c.title} subtitle={c.schedule}>
            <p>Trainer: {c.trainer?.name || "TBD"}</p>
            <p>Capacity: {c.capacity || "—"}</p>
            <button className="btn" onClick={() => handleEnroll(c)}>Enroll (demo)</button>
          </Card>
        ))}
      </div>
    </>
  );
}
