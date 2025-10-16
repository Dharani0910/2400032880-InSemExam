import React from "react";
import Card from "./Card.jsx";

function App() {
  return (
    <div style={{ padding: "20px", display: "grid", gap: "20px" }}>
      <Card>
        <h2>Profile</h2>
        <p>This is a user profile card.</p>
      </Card>

      <Card>
        <h3>Notifications</h3>
        <ul>
          <li>New message received</li>
          <li>Friend request accepted</li>
        </ul>
      </Card>

      <Card>
        <button>Click Me</button>
      </Card>
    </div>
  );
}

export default App;

