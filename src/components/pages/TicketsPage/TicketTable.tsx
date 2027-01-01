import React from "react";
import { Ticket, TicketPriority, TicketStatus } from "../../../types/Ticket";
import Icon from "../../Icon";

export type TicketStatusFilter = TicketStatus | "all";
export type TicketPriorityFilter = TicketPriority | "all";

interface TicketTableProps {
  tickets: Ticket[];
  totalCount: number;
  openCount: number;
  inProgressCount: number;
  resolvedCount: number;
  closedCount: number;
  loading: boolean;
  errorMessage: string;
  search: string;
  statusFilter: TicketStatusFilter;
  priorityFilter: TicketPriorityFilter;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: TicketStatusFilter) => void;
  onPriorityChange: (value: TicketPriorityFilter) => void;
  onClearFilters: () => void;
  onEdit: (ticket: Ticket) => void;
  onDelete: (ticket: Ticket) => void;
  onRefresh: () => void;
};

const categoryLabels: Record<Ticket["category"], string> = {
  informatique: "Informatique",
  reseau: "Réseau",
  materiel: "Matériel",
  administratif: "Administratif",
};
const statusLabels: Record<TicketStatus, string> = {
  ouvert: "Ouvert",
  "en-cours": "En cours",
  resolu: "Résolu",
  ferme: "Fermé",
};
const priorityLabels: Record<TicketPriority, string> = {
  basse: "Basse",
  normale: "Normale",
  haute: "Haute",
  urgente: "Urgente",
};
const formatCreatedAt = (value: string): string => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date inconnue" : date.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
};

const TicketTable: React.FC<TicketTableProps> = ({
  tickets,
  totalCount,
  openCount,
  inProgressCount,
  resolvedCount,
  closedCount,
  loading,
  errorMessage,
  search,
  statusFilter,
  priorityFilter,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onClearFilters,
  onEdit,
  onDelete,
  onRefresh,
}) => (
  <section className="ticket-list-panel page-surface" aria-labelledby="tickets-title">
    <div className="tickets-toolbar">
      <div className="tickets-heading-row">
        <div>
          <div className="eyebrow">Centre de support</div>
          <h1 id="tickets-title" className="page-heading">Tickets</h1>
          <p className="page-description">Incidents et demandes de votre espace de travail.</p>
        </div>
        <button type="button" className="action-button" onClick={onRefresh} disabled={loading}>
          <Icon name="refresh" className={loading ? "refresh-mark is-loading" : "refresh-mark"} size={15} />
          Actualiser
        </button>
      </div>
      <div className="ticket-counts" aria-label="Synthèse des tickets">
        <span><strong>{totalCount}</strong> au total</span>
        <span><i className="count-dot is-open" />{openCount} ouverts</span>
        <span><i className="count-dot is-progress" />{inProgressCount} en cours</span>
        <span><i className="count-dot is-resolved" />{resolvedCount} résolus</span>
        <span><i className="count-dot is-closed" />{closedCount} fermés</span>
      </div>
      <div className="ticket-filters">
        <label className="ticket-search">
          <Icon name="search" size={16} />
          <span className="visually-hidden">Rechercher par titre ou identifiant</span>
          <input type="search" value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Rechercher les tickets…" />
          {search && <button type="button" className="search-clear" aria-label="Effacer la recherche" onClick={() => onSearchChange("")}><Icon name="close" size={14} /></button>}
        </label>
        <label className="filter-select">
          <span className="visually-hidden">Filtrer par statut</span>
          <select className="form-control" value={statusFilter} onChange={(event) => onStatusChange(event.target.value as TicketStatusFilter)}>
            <option value="all">Tous les statuts</option>
            {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <span className="visually-hidden">Filtrer par priorité</span>
          <select className="form-control" value={priorityFilter} onChange={(event) => onPriorityChange(event.target.value as TicketPriorityFilter)}>
            <option value="all">Toutes les priorités</option>
            {Object.entries(priorityLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
    </div>

    {errorMessage && (
      <div className="tickets-error alert-banner" role="alert">
        <span>{errorMessage}</span>
        <button type="button" className="action-button" onClick={onRefresh}>Réessayer</button>
      </div>
    )}

    <div className="ticket-table-scroll" aria-busy={loading}>
      <table className="ticket-table">
        <thead>
          <tr>
            <th scope="col">Ticket</th>
            <th scope="col">Catégorie</th>
            <th scope="col">Priorité</th>
            <th scope="col">Statut</th>
            <th scope="col" className="ticket-actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td className="table-message" colSpan={5}><span className="loading-indicator" />Chargement des tickets…</td></tr>
          ) : tickets.length === 0 ? (
            <tr>
              <td className="table-message empty-state" colSpan={5}>
                <span className="empty-icon"><Icon name={hasActiveFilters ? "search" : "inbox"} size={21} /></span>
                <strong>{errorMessage ? "Liste indisponible" : hasActiveFilters ? "Aucun résultat" : "Aucun ticket pour le moment"}</strong>
                <span>{errorMessage ? "Réessayez le chargement pour afficher vos demandes." : hasActiveFilters ? "Modifiez la recherche ou les filtres." : "Les demandes créées apparaîtront dans cette liste."}</span>
                {hasActiveFilters && <button type="button" className="text-button" onClick={onClearFilters}>Effacer les filtres</button>}
              </td>
            </tr>
          ) : tickets.map((ticket) => (
            <tr key={ticket._id}>
              <td className="ticket-primary-cell">
                <span className="ticket-title">{ticket.title}</span>
                <code className="ticket-id" title={`Identifiant complet : ${ticket._id}`}>#{ticket._id.slice(-6)}</code>
                <time className="ticket-created-at" dateTime={ticket.createdAt}>{formatCreatedAt(ticket.createdAt)}</time>
              </td>
              <td><span className="category-label">{categoryLabels[ticket.category]}</span></td>
              <td><span className={`status-badge priority-${ticket.priority}`}>{priorityLabels[ticket.priority]}</span></td>
              <td><span className={`status-badge status-${ticket.status}`}>{statusLabels[ticket.status]}</span></td>
              <td>
                <div className="row-actions">
                  <button type="button" className="row-action" onClick={() => onEdit(ticket)} aria-label={`Modifier ${ticket.title}`}>
                    <Icon name="edit" size={15} /><span>Modifier</span>
                  </button>
                  <button type="button" className="row-action delete-action" onClick={() => onDelete(ticket)} aria-label={`Supprimer ${ticket.title}`}>
                    <Icon name="trash" size={15} /><span>Supprimer</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="table-footnote">Affichage de {tickets.length} sur {totalCount} tickets</div>
  </section>
);

export default TicketTable;
