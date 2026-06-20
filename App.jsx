import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Task Manager App</h1>

      <hr />

      <h2>Login Page</h2>
      <Login />

      <hr />

      <h2>Register Page</h2>
      <Register />

      <hr />

      <h2>Dashboard</h2>
      <Dashboard />
    </div>
  );
}