import React from "react";
import "./Header.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useTheme } from "../../../context/ThemeContext";
import Icon from "../../Icon";

interface HeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ sidebarOpen, onToggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pageTitle = pathname === "/tickets"
    ? "Tickets"
    : pathname === "/profile"
      ? "Paramètres"
      : pathname === "/login"
        ? "Connexion"
        : pathname === "/register"
          ? "Créer un compte"
          : "Accueil";

  const handleLogout = (): void => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="app-header">
      <button
        id="open-sidebar"
        className="icon-button header-menu-button"
        aria-label={sidebarOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={sidebarOpen}
        aria-controls="sidebar"
        onClick={onToggleSidebar}
      >
        <Icon name={sidebarOpen ? "close" : "menu"} />
      </button>
      <Link className="brand-lockup" to="/" aria-label="TicketFlow, accueil">
        <span className="brand-mark" aria-hidden="true">T</span>
        <span className="brand-name">TicketFlow</span>
      </Link>
      <span className="header-divider" aria-hidden="true" />
      <div className="header-current-view" aria-live="polite">
        <span>{pageTitle}</span>
      </div>
      <div className="header-actions">
        <button
          id="theme-toggle"
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
          title={theme === "dark" ? "Thème clair" : "Thème sombre"}
        >
          <Icon name={theme === "dark" ? "sun" : "moon"} />
        </button>
        {user && (
          <>
            <span className="header-user" title={`Compte ${user.id}`}>
              <span className="user-avatar"><Icon name="user" size={15} /></span>
              <span className="user-label">Compte</span>
            </span>
            <button type="button" className="header-logout" onClick={handleLogout}>
              <Icon name="logout" size={16} />
              <span>Quitter</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
};
export default Header;
