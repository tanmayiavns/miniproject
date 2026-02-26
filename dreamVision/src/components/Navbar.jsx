import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>DreamVision</h2>
      <div>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/signup" style={styles.button}>Sign Up</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 60px",
    background: "rgba(0,0,0,0.2)",
    backdropFilter: "blur(10px)",
  },
  logo: {
    color: "white",
    fontWeight: "600",
  },
  link: {
    color: "white",
    marginRight: "20px",
    textDecoration: "none",
  },
  button: {
    padding: "8px 18px",
    borderRadius: "20px",
    background: "linear-gradient(90deg, #8b5cf6, #ec4899)",
    color: "white",
    textDecoration: "none",
  },
};

export default Navbar;
