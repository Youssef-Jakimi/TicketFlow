import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import TicketForm from "./TicketsPage/TicketForm";
import TicketTable, { TicketPriorityFilter, TicketStatusFilter } from "./TicketsPage/TicketTable";
import { createTicket, deleteTicket, getTickets, updateTicket } from "../../api/ticketService";
import { Ticket, TicketInput } from "../../types/Ticket";
import Icon from "../Icon";
import "./TicketsPage/TicketsPage.css";

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<{ message?: string; error?: string }>(error)) {
    return error.response?.data?.message || error.response?.data?.error || "Impossible de communiquer avec l’API.";
  }
  return "Impossible de communiquer avec l’API.";
};

const TicketsPage: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TicketStatusFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<TicketPriorityFilter>("all");
  const [pendingDelete, setPendingDelete] = useState<Ticket | null>(null);
  const [toast, setToast] = useState("");
  const cancelDeleteRef = useRef<HTMLButtonElement>(null);
  const confirmDeleteRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const loadTickets = useCallback(async (): Promise<void> => {
    setLoading(true);
    setErrorMessage("");
    try {
      setTickets(await getTickets());
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTickets();
  }, [loadTickets]);

  useEffect(() => {
    if (!pendingDelete) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    cancelDeleteRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setPendingDelete(null);
      if (event.key === "Tab" && event.shiftKey && document.activeElement === cancelDeleteRef.current) {
        event.preventDefault();
        confirmDeleteRef.current?.focus();
      } else if (event.key === "Tab" && !event.shiftKey && document.activeElement === confirmDeleteRef.current) {
        event.preventDefault();
        cancelDeleteRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [pendingDelete]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const visibleTickets = tickets.filter((ticket) => {
    const query = search.trim().toLocaleLowerCase();
    const matchesSearch = !query
      || ticket.title.toLocaleLowerCase().includes(query)
      || ticket._id.toLocaleLowerCase().includes(query);
    return matchesSearch
      && (statusFilter === "all" || ticket.status === statusFilter)
      && (priorityFilter === "all" || ticket.priority === priorityFilter);
  });

  const handleSave = async (ticket: TicketInput): Promise<void> => {
    if (editingTicket) {
      await updateTicket(editingTicket._id, ticket);
    } else {
      await createTicket(ticket);
    }
    setEditingTicket(null);
    await loadTickets();
    setToast(editingTicket ? "Le ticket a été mis à jour." : "Le ticket a été créé.");
  };

  const handleEdit = (ticket: Ticket): void => {
    setEditingTicket(ticket);
    document.getElementById("ticketForm")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleDelete = async (): Promise<void> => {
    if (!pendingDelete) return;
    const ticket = pendingDelete;
    try {
      await deleteTicket(ticket._id);
      if (editingTicket?._id === ticket._id) setEditingTicket(null);
      setPendingDelete(null);
      await loadTickets();
      setToast("Le ticket a été supprimé.");
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
      setPendingDelete(null);
    }
  };

  const clearFilters = (): void => {
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("all");
  };

  const openCount = tickets.filter((ticket) => ticket.status === "ouvert").length;
  const inProgressCount = tickets.filter((ticket) => ticket.status === "en-cours").length;
  const resolvedCount = tickets.filter((ticket) => ticket.status === "resolu").length;
  const closedCount = tickets.filter((ticket) => ticket.status === "ferme").length;
  const hasActiveFilters = Boolean(search.trim()) || statusFilter !== "all" || priorityFilter !== "all";

  return (
    <div className="ticket-workspace">
      <TicketTable
        tickets={visibleTickets}
        totalCount={tickets.length}
        openCount={openCount}
        inProgressCount={inProgressCount}
        resolvedCount={resolvedCount}
        closedCount={closedCount}
        loading={loading}
        errorMessage={errorMessage}
        search={search}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
        onClearFilters={clearFilters}
        onEdit={handleEdit}
        onDelete={setPendingDelete}
        onRefresh={() => void loadTickets()}
      />
      <TicketForm
        editingTicket={editingTicket}
        onSave={handleSave}
        onCancel={() => setEditingTicket(null)}
      />
      {toast && <div className="toast-banner" role="status" aria-live="polite"><Icon name="check" />{toast}</div>}
      {pendingDelete && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingDelete(null); }}>
          <section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-description">
            <h2 id="delete-title">Supprimer ce ticket ?</h2>
            <p id="delete-description">« {pendingDelete.title} » sera supprimé définitivement.</p>
            <div className="dialog-actions">
              <button ref={cancelDeleteRef} type="button" className="action-button" onClick={() => setPendingDelete(null)}>Annuler</button>
              <button ref={confirmDeleteRef} type="button" className="action-button danger" onClick={() => void handleDelete()}>Supprimer</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default TicketsPage;
