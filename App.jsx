import React from "react";
import ResponsiveStudentInfo from "./components/ResponsiveStudentInfo";

function App() {
  return (
    <div className="App">
      <header style={{ textAlign: "center", margin: "20px 0" }}>
        <h1>Welcome to My App</h1>
      </header>
      <main>
        <ResponsiveStudentInfo />
      </main>
    </div>
  );
}

export default App;
