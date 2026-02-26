export default function Processing() {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.loader}></div>
          <h2>Generating your dream home...</h2>
          <p>Our AI is creating the best layout for your plot.</p>
        </div>
      </div>
    );
  }
  
  const styles = {
    container: {
      height: "80vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      backgroundColor: "#020617",
      padding: "50px",
      borderRadius: "12px",
      textAlign: "center",
    },
    loader: {
      width: "50px",
      height: "50px",
      border: "5px solid #1e293b",
      borderTop: "5px solid #2563eb",
      borderRadius: "50%",
      margin: "0 auto 20px",
      animation: "spin 1s linear infinite",
    },
  };
  