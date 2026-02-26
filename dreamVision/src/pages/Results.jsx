import React, { useEffect, useState } from "react";

function Results() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("result");
    if (data) {
      setResult(JSON.parse(data));
    }
  }, []);

  if (!result) {
    return <h2>No result found</h2>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Generated House Plan</h2>

        {/* Since backend returns result.result */}
        <p style={styles.text}>{result.result}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f6fb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "90%",
    maxWidth: "500px",
  },
  title: {
    color: "#000",
    marginBottom: "20px",
  },
  text: {
    color: "#333",
    fontSize: "18px",
  },
};

export default Results;
