import React from "react";
import "./Header.css";
interface headerProps {
  theme: "light" | "dark" | null;
  toggleTheme: () => void;
}
const Header: React.FC = ({ theme, toggleTheme }) => {
  return (
    <header className="header">
      <button
        id="open-sidebar"
        className="sidebar-toggle"
        aria-label="Ouvrir le menu"
        aria-expanded="false"
        aria-controls="sidebar"
      >
        &#9776;
      </button>
      <div className="header-title">
        <h1>TicketFlow</h1>
        <p>Signaler, suivre et résoudre les incidents.</p>
      </div>
      <button id="theme-toggle" className="theme-btn">
        &#x1F319; Mode Sombre
      </button>
    </header>
  );
};
export default Header;
