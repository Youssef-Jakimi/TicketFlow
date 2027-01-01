import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Icon from "../Icon";

const HomePage: React.FC = () => {
  const { token } = useAuth();

  return (
    <section className="home-page">
      <div className="home-intro">
        <div className="eyebrow">Support interne</div>
        <h1 className="page-heading">Bienvenue sur TicketFlow</h1>
        <p className="page-description">Un espace clair pour signaler les incidents, suivre leur résolution et garder les demandes organisées.</p>
        <Link className="action-button primary home-primary-action" to={token ? "/tickets" : "/login"}>
          <Icon name="ticket" size={16} />
          {token ? "Ouvrir les tickets" : "Se connecter"}
        </Link>
      </div>
      <div className="home-sections" aria-label="Fonctionnalités principales">
        <Link className="home-section-link page-surface" to={token ? "/tickets" : "/login"}>
          <span className="home-section-icon"><Icon name="ticket" /></span>
          <span><strong>Gestion des tickets</strong><small>Créer, retrouver et mettre à jour les demandes.</small></span>
          <span className="home-link-arrow"><Icon name="arrow-right" /></span>
        </Link>
        <Link className="home-section-link page-surface" to="/profile">
          <span className="home-section-icon"><Icon name="user" /></span>
          <span><strong>Préférences</strong><small>Choisir l’apparence de votre espace.</small></span>
          <span className="home-link-arrow"><Icon name="arrow-right" /></span>
        </Link>
      </div>
    </section>
  );
};
export default HomePage;
