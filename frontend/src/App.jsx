import { useEffect, useState } from "react";
import Users from "./APIsCall/user";
import LoginPage from "./components/login";
import RegisterPage from "./components/register";
import AdminPanel from "./components/AdminPanel";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [currentView, setCurrentView] = useState("login");
  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || "user";
  });

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setRole("user");
    setCurrentView("login");
  };

  useEffect(() => {
    const logged = localStorage.getItem("isLoggedIn");
    const savedRole = localStorage.getItem("role");
    if (logged === "true") {
      setIsLoggedIn(true);
      setRole(savedRole || "user");
    }
  }, []);

  // If logged in → check role
  if (isLoggedIn) {
    return role === "admin" ? (
      <AdminPanel handleLogout={handleLogout} />
    ) : (
      <Users handleLogout={handleLogout} />
    );
  }

  // Not logged in → show login/register
  return (
    <>
      {currentView === "login" ? (
        <LoginPage
          setIsLoggedIn={setIsLoggedIn}
          setRole={setRole}
          switchToRegister={() => setCurrentView("register")}
        />
      ) : (
        <RegisterPage
          setIsLoggedIn={setIsLoggedIn}
          setRole={setRole}
          switchToLogin={() => setCurrentView("login")}
        />
      )}
    </>
  );
}

export default App;
