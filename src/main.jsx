import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./app.css";

import { AuthProvider } from "./context/AuthContext";
import { EventProvider } from "./context/EventContext";
import { TaskProvider } from "./context/TaskContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <TaskProvider>
        <EventProvider>
          <App />
        </EventProvider>
      </TaskProvider>
    </AuthProvider>
  </React.StrictMode>
);
