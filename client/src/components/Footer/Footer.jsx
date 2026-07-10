import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-section">

          <h2>SmartCareer</h2>

          <p>
            Empowering students through AI-powered learning,
            skill gap analytics and career guidance.
          </p>

        </div>

        <div className="footer-section">

          <h3>Quick Links</h3>

          <p>Home</p>
          <p>Features</p>
          <p>Contact</p>

        </div>

        <div className="footer-section">

          <h3>Contact</h3>

          <p>support@smartcareer.com</p>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 SmartCareer. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;