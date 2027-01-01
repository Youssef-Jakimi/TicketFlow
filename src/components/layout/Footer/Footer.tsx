import React from "react";
import "./Footer.css";
const Footer: React.FC = () => {
  return (
    <footer className="app-footer">
      <span>TicketFlow <span aria-hidden="true">·</span> Outil interne de gestion des incidents</span>
      <span className="footer-meta">© 2026 TicketFlow</span>
    </footer>
  );
};
export default Footer;
