import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import Icon from "../Icon";

const ProfilePage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <section className="settings-page">
      <div className="eyebrow">Préférences personnelles</div>
      <h1 className="page-heading">Paramètres</h1>
      <p className="page-description">Gérez votre apparence et votre session TicketFlow.</p>
      <div className="settings-list page-surface">
        <section className="settings-row" aria-labelledby="account-heading">
          <div className="settings-row-icon"><Icon name="user" /></div>
          <div className="settings-row-copy">
            <h2 id="account-heading" className="section-heading">Compte</h2>
            <p>{user ? `Session authentifiée · ${user.id}` : "Aucune session authentifiée"}</p>
          </div>
          <span className={`account-state${token ? " is-authenticated" : ""}`}>{token ? "Connecté" : "Déconnecté"}</span>
        </section>
        <section className="settings-row" aria-labelledby="appearance-heading">
          <div className="settings-row-icon"><Icon name={theme === "dark" ? "moon" : "sun"} /></div>
          <div className="settings-row-copy">
            <h2 id="appearance-heading" className="section-heading">Apparence</h2>
            <p>Thème {theme === "dark" ? "sombre" : "clair"}. Votre choix est mémorisé sur cet appareil.</p>
          </div>
          <button type="button" className="action-button" onClick={toggleTheme}>Changer de thème</button>
        </section>
        {token && (
          <section className="settings-row" aria-labelledby="session-heading">
            <div className="settings-row-icon"><Icon name="logout" /></div>
            <div className="settings-row-copy">
              <h2 id="session-heading" className="section-heading">Session</h2>
              <p>Déconnectez ce compte de TicketFlow sur cet appareil.</p>
            </div>
            <button type="button" className="action-button danger" onClick={handleLogout}>Déconnexion</button>
          </section>
        )}
      </div>
    </section>
  );
};
export default ProfilePage;
