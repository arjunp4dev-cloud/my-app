import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>My Tasks Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>
        
        <Link to="/task1">
          <div style={{
            padding: "30px",
            background: "#4CAF50",
            color: "white",
            borderRadius: "10px",
            textAlign: "center"
          }}>
            AutoGrid Task
          </div>
        </Link>

        <Link to="/task2">
          <div style={{
            padding: "30px",
            background: "#2196F3",
            color: "white",
            borderRadius: "10px",
            textAlign: "center"
          }}>
            Task 2
          </div>
        </Link>

      </div>
    </div>
  );
}

export default Home;