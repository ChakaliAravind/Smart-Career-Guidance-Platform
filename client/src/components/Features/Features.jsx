import "./Features.css";

function Features() {

  const features = [
    {
      icon: "📚",
      title: "Personalized Learning",
      description:
        "Get customized learning paths based on your current skills and career goals.",
    },
    {
      icon: "📊",
      title: "Skill Gap Analysis",
      description:
        "Identify missing skills and receive AI-powered recommendations to improve.",
    },
    {
      icon: "💼",
      title: "Career Guidance",
      description:
        "Explore career opportunities based on your interests and strengths.",
    },
    {
      icon: "🎯",
      title: "Job Recommendations",
      description:
        "Receive relevant internship and job suggestions based on your profile.",
    },
  ];

  return (
    <section className="features">

      <h2>Why Choose Our Platform?</h2>

      <div className="feature-grid">

        {features.map((feature, index) => (

          <div className="feature-card" key={index}>

            <div className="feature-icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Features;