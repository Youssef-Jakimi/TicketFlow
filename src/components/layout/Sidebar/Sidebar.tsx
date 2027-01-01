import React from "react";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import Icon from "../../Icon";

interface SidebarProps {
  open: boolean;
  onNavigate: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onNavigate }) => {
  return (
    <aside
      id="sidebar"
      className={`sidebar${open ? " open" : ""}`}
      aria-label="Menu latéral"
      aria-hidden={!open}
      inert={!open}
    >
      <div className="sidebar-section-label">Espace de travail</div>
      <nav aria-label="Navigation principale">
      <ul className="sidebar-nav">
        <li>
          <NavLink to="/" end onClick={onNavigate}>
            <Icon name="home" />
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" onClick={onNavigate}>
            <Icon name="user" />
            Paramètres
          </NavLink>
        </li>
        <li>
          <NavLink to="/tickets" onClick={onNavigate}>
            <Icon name="ticket" />
            Tickets
          </NavLink>
        </li>
      </ul>
      </nav>
      <div className="sidebar-bottom-note">Suivi des incidents</div>
    </aside>
  );
};
export default Sidebar;
