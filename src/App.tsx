import React, { useEffect, useState } from "react";
import "./index.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";
import BackToTopBtn from "./components/layout/BackToTopBtn/BackToTopBtn";
import Sidebar from "./components/layout/Sidebar/Sidebar";
import HomePage from "./components/pages/HomePage";
import TicketsPage from "./components/pages/TicketsPage";
import ProfilePage from "./components/pages/ProfilePage";
import LoginPage from "./components/pages/LoginPage";
import RegisterPage from "./components/pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import "./components/pages/Pages.css";

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = (): void => setSidebarOpen(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="app-shell">
            <Header
              sidebarOpen={sidebarOpen}
              onToggleSidebar={() => setSidebarOpen((open) => !open)}
            />
            <Sidebar open={sidebarOpen} onNavigate={closeSidebar} />
            {sidebarOpen && (
              <button
                type="button"
                className="sidebar-backdrop"
                aria-label="Fermer le menu"
                onClick={closeSidebar}
              />
            )}
            <main className={`app-main${sidebarOpen ? " nav-is-open" : ""}`} onClick={closeSidebar}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route
                  path="/tickets"
                  element={<ProtectedRoute><TicketsPage /></ProtectedRoute>}
                />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <BackToTopBtn />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};
export default App;
