import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import ResumeDetail from "./pages/ResumeDetail";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeDetails from "./pages/ResumeDetails";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route
          path="/login"
          element={
            token ? (
              <Navigate to="/" replace />
            ) : (
              <Login />
            )
          }
        />

        {/* Register */}
        <Route
          path="/register"
          element={
            token ? (
              <Navigate to="/" replace />
            ) : (
              <Register />
            )
          }
        />

        {/* Dashboard */}
        <Route
          path="/"
          element={
            token ? (
              <Dashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Resume Details */}
        <Route
          path="/resume/:id"
          element={
            token ? (
              <ResumeDetails />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={
            <Navigate
              to={token ? "/" : "/login"}
              replace
            />
          }
        />
        <Route
  path="/resume/:id"
  element={
    localStorage.getItem("token")
      ? <ResumeDetail />
      : <Navigate to="/login" />
  }
/>
      </Routes>
      
    </BrowserRouter>
  );
}

export default App;