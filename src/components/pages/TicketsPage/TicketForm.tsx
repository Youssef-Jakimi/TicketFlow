import React from "react";
const TicketForm: React.FC = () => {
  return (
    <aside className="ticket-form">
      <h2>Créer un ticket</h2>
      <form id="ticketForm">
        <label htmlFor="ticketTitle">Titre</label>
        <input type="text" id="ticketTitle" name="title" />
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={4} />
        <label htmlFor="category">Catégorie</label>
        <select id="category" name="category">
          <option value="">-- Choisir --</option>
          <option value="informatique">Informatique</option>
          <option value="reseau">Réseau</option>
          <option value="materiel">Matériel</option>
          <option value="administratif">Administratif</option>
        </select>
        <label htmlFor="priority">Priorité</label>
        <select id="priority" name="priority">
          <option value="basse">Basse</option>
          <option value="normale">Normale</option>
          <option value="haute">Haute</option>
          <option value="urgente">Urgente</option>
        </select>
        <label htmlFor="status">Statut</label>
        <select id="status" name="status">
          <option value="ouvert">Ouvert</option>
          <option value="en-cours">En cours</option>
          <option value="resolu">Résolu</option>
          <option value="ferme">Fermé</option>
        </select>
        <button type="submit" id="submitBtn">
          Créer le ticket
        </button>
      </form>
    </aside>
  );
};
export default TicketForm;
