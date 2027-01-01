import React from "react";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";
const Sidebar: React.FC = () => {
  return (
    <aside id="sidebar" className="sidebar" aria-label="Menu latéral">
      <h2>TicketFlow</h2>
      <ul>
        <li>
          <NavLink to="/" end>
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile">Profil</NavLink>
        </li>
        <li>
          <NavLink to="/tickets">Tickets</NavLink>
        </li>
      </ul>
    </aside>
  );
};
export default Sidebar;
