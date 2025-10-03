import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>FitnessPro</h1>
        <p>Get fit. Join classes. Train with experts.</p>
        <Link to="/plans" className="btn">View Plans</Link>
      </div>

      <h2>Quick Links</h2>
      <div className="grid">
        <div className="card">
          <h3>Trainers</h3>
          <p>Meet our certified trainers.</p>
          <Link to="/trainers" className="btn">See trainers</Link>
        </div>
        <div className="card">
          <h3>Classes</h3>
          <p>Group classes for all levels.</p>
          <Link to="/classes" className="btn">See classes</Link>
        </div>
        <div className="card">
          <h3>Contact</h3>
          <p>Have a question? Reach out.</p>
          <Link to="/contact" className="btn">Contact us</Link>
        </div>
      </div>
    </>
  );
}
