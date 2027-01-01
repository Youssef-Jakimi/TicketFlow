import React, { useEffect } from "react";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";
import BackToTopBtn from "./components/layout/BackToTopBtn/BackToTopBtn";
import Sidebar from "./components/layout/Sidebar/Sidebar";
import HomePage from "./components/pages/HomePage";
import TicketsPage from "./components/pages/TicketsPage";
import ProfilePage from "./components/pages/ProfilePage";
import { useState } from "react";

const App: React.FC = () => {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    const isDark = localStorage.getItem("theme");
    isDark === "dark" ? setTheme("dark") : setTheme("light");
  }, []);

  useEffect(() => {
    if (theme === null) return;
    document.body.classList.toggle("dark-mode", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggletheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  return (
    <>
      <BrowserRouter>
        <Header/>
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/tickets" element={<TicketsPage />} />
          </Routes>
        </main>
        <Footer />
        <BackToTopBtn />
      </BrowserRouter>
    </>
  );
};
export default App;
