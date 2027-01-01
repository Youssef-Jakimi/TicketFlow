import React from "react";
const TicketTable: React.FC = () => {
  return (
    <section>
      <h2>Liste des tickets</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Titre</th>
            <th>Catégorie</th>
            <th>Priorité</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </section>
  );
};
export default TicketTable;
