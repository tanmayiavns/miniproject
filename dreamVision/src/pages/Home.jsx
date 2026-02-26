import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>DreamVision</h2>
        <div>
          <Link to="/login" style={styles.navLink}>Login</Link>
          <Link to="/signup" style={styles.navButton}>Sign Up</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Design Your Dream Home with AI
        </h1>
        <p style={styles.heroText}>
          Upload your plot and get instant 3D and VR house designs.
        </p>

        <div style={styles.heroButtons}>
          <Link to="/signup" style={styles.primaryButton}>
            Get Started
          </Link>
          <Link to="/login" style={styles.secondaryButton}>
            Login
          </Link>
        </div>
      </section>

      {/* Video Section */}
      <section style={styles.videoSection}>
        <h2 style={styles.sectionTitle}>How It Works</h2>

        <div style={styles.videoBox}>
          <p style={{ color: "#aaa" }}>
            Your demo video will appear here
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2026 DreamVision. All rights reserved.</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    alignItems: "center",
  },

  logo: {
    margin: 0,
  },

  navLink: {
    marginRight: "20px",
    textDecoration: "none",
    color: "white",
    fontSize: "16px",
  },

  navButton: {
    textDecoration: "none",
    background: "white",
    color: "#203a43",
    padding: "8px 16px",
    borderRadius: "6px",
    fontWeight: "bold",
  },

  hero: {
    textAlign: "center",
    padding: "80px 20px",
  },

  heroTitle: {
    fontSize: "48px",
    marginBottom: "20px",
  },

  heroText: {
    fontSize: "18px",
    marginBottom: "30px",
    color: "#ddd",
  },

  heroButtons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  primaryButton: {
    background: "white",
    color: "#203a43",
    padding: "12px 24px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  secondaryButton: {
    border: "2px solid white",
    color: "white",
    padding: "12px 24px",
    borderRadius: "8px",
    textDecoration: "none",
  },

  videoSection: {
    textAlign: "center",
    padding: "60px 20px",
  },

  sectionTitle: {
    marginBottom: "20px",
  },

  videoBox: {
    width: "70%",
    height: "350px",
    margin: "0 auto",
    background: "#111",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    marginTop: "60px",
    borderTop: "1px solid rgba(255,255,255,0.2)",
  },
};

export default Home;
