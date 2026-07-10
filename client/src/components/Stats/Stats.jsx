import "./Stats.css";

function Stats() {
  return (
    <section className="stats">

      <h2>Our Impact</h2>

      <div className="stats-container">

        <div className="stat-card">
          <h3>5000+</h3>
          <p>Students Guided</p>
        </div>

        <div className="stat-card">
          <h3>120+</h3>
          <p>Learning Resources</p>
        </div>

        <div className="stat-card">
          <h3>300+</h3>
          <p>Career Paths</p>
        </div>

        <div className="stat-card">
          <h3>200+</h3>
          <p>Partner Companies</p>
        </div>

      </div>

    </section>
  );
}

export default Stats;