export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "white",
      padding: "20px",
      fontFamily: "sans-serif"
    }}>
      <h1>JDU TECHHUB</h1>
      <p>App is running successfully 🚀</p>

      <div style={{
        marginTop: 20,
        padding: 15,
        border: "1px solid #333",
        borderRadius: 10
      }}>
        <h3>System Status</h3>
        <ul>
          <li>Frontend: OK</li>
          <li>React: OK</li>
          <li>Pi SDK: Disabled (safe mode)</li>
          <li>Auth: Disabled</li>
        </ul>
      </div>
    </div>
  );
}
