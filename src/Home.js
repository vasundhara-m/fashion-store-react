/*function Home({ onLogout }) {
  return (
    <div style={homeStyles.container}>
      <div style={homeStyles.card}>
        <h2>Welcome Home </h2>
        <p>You are successfully logged in</p>
        <button onClick={onLogout} style={homeStyles.button}>
          Logout
        </button>
      </div>
    </div>
  );
}

const homeStyles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8"
  },
  card: {
    padding: "30px",
    background: "#fff",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)"
  },
  button: {
    marginTop: "15px",
    padding: "10px 20px",
    background: "#2c5364",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Home;
*/
function Home({ onLogout, onViewProducts }) {
  return (
    <div style={homeStyles.container}>
      <div style={homeStyles.card}>
        <h2>Welcome to Dress Store 👗</h2>
        <p>You are successfully logged in</p>

        <button onClick={onViewProducts} style={homeStyles.button}>
          View Dresses
        </button>

        <button onClick={onLogout} style={homeStyles.logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
}

const homeStyles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8"
  },
  card: {
    padding: "35px",
    background: "#fff",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
    width: "320px"
  },
  button: {
    width: "100%",
    marginTop: "15px",
    padding: "10px",
    background: "#2c5364",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px"
  },
  logoutBtn: {
    width: "100%",
    marginTop: "10px",
    padding: "10px",
    background: "#b91c1c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px"
  }
};

export default Home;
