import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import Receptionist from "./pages/Receptionist";
import WaitingRoom from "./pages/WaitingRoom";
import DoctorDashboard from "./pages/DoctorDashboard";

function App() {
  const [queue, setQueue] = useState(() => {
    const savedQueue = localStorage.getItem("queue");
    return savedQueue ? JSON.parse(savedQueue) : [];
  });

  const [currentToken, setCurrentToken] = useState(() => {
    const savedToken =
      localStorage.getItem("currentToken");
    return savedToken
      ? JSON.parse(savedToken)
      : null;
  });

  useEffect(() => {
    localStorage.setItem(
      "queue",
      JSON.stringify(queue)
    );
  }, [queue]);

  useEffect(() => {
    localStorage.setItem(
      "currentToken",
      JSON.stringify(currentToken)
    );
  }, [currentToken]);

  return (
    <BrowserRouter>
      <div
        style={{
          padding: "20px",
          background: "#0f172a",
          minHeight: "100vh",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1>🏥 MediQueue</h1>

        <div style={{ marginBottom: "20px" }}>
          <Link
            to="/"
            style={{
              color: "white",
              marginRight: "20px",
            }}
          >
            Receptionist
          </Link>

          <Link
            to="/waiting-room"
            style={{
              color: "white",
              marginRight: "20px",
            }}
          >
            Waiting Room
          </Link>

          <Link
            to="/doctor"
            style={{
              color: "white",
            }}
          >
            Doctor
          </Link>
        </div>

        <Routes>
          <Route
            path="/"
            element={
              <Receptionist
                queue={queue}
                setQueue={setQueue}
                currentToken={currentToken}
                setCurrentToken={setCurrentToken}
              />
            }
          />

          <Route
            path="/waiting-room"
            element={
              <WaitingRoom
                queue={queue}
                currentToken={currentToken}
              />
            }
          />

          <Route
            path="/doctor"
            element={
              <DoctorDashboard
                currentToken={currentToken}
                queue={queue}
                setQueue={setQueue}
                setCurrentToken={setCurrentToken}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;