import "./Hero.css";
//import heroImage from "../../assets/hero.png";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>
          Smart Adaptive Learning
          <br />
          & Career Guidance Platform
        </h1>

        <p>
          Empowering students through AI-powered learning,
          skill gap analytics, personalized career guidance,
          and intelligent job recommendations.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Get Started
          </button>

          <button className="secondary-btn">
            Explore Features
          </button>

        </div>

      </div>

      <div className="hero-right">

<div
  style={{
    width: "400px",
    height: "300px",
    background: "#dbeafe",
    border: "2px solid #2563EB",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    color: "#1E3A8A",
  }}
>
  Hero Image Here
</div>
      </div>

    </section>
  );
}

export default Hero;