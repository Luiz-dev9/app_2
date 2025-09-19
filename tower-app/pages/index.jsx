export default function Home() {
  const styles = {
    container: {
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Roboto, sans-serif",
      color: "#333",
    },
    title: {
      fontSize: "2.5rem",
      color: "#4cafef",
      marginBottom: "20px",
      textShadow: "2px 2px 5px rgba(0, 0, 0, 0.2)",
    },
    text: {
      fontSize: "1.2rem",
      color: "#666",

  
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🚀 Tower App funcionando!</h1>
      <p style={styles.text}>Página inicial carregada com sucesso.</p>
    </div>
  );
}
