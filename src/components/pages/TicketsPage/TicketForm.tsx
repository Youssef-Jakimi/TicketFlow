import React, { FormEvent, useEffect, useState } from "react";
import axios from "axios";
import {
  Ticket,
  TicketCategory,
  TicketInput,
  TicketPriority,
  TicketStatus,
} from "../../../types/Ticket";

interface TicketFormProps {
  editingTicket: Ticket | null;
  onSave: (ticket: TicketInput) => Promise<void>;
  onCancel: () => void;
}

const categories: { value: TicketCategory; label: string }[] = [
  { value: "informatique", label: "Informatique" },
  { value: "reseau", label: "Réseau" },
  { value: "materiel", label: "Matériel" },
  { value: "administratif", label: "Administratif" },
];
const priorities: { value: TicketPriority; label: string }[] = [
  { value: "basse", label: "Basse" },
  { value: "normale", label: "Normale" },
  { value: "haute", label: "Haute" },
  { value: "urgente", label: "Urgente" },
];
const statuses: { value: TicketStatus; label: string }[] = [
  { value: "ouvert", label: "Ouvert" },
  { value: "en-cours", label: "En cours" },
  { value: "resolu", label: "Résolu" },
  { value: "ferme", label: "Fermé" },
];

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<{ message?: string; error?: string }>(error)) {
    return error.response?.data?.message || error.response?.data?.error || "Échec de l’enregistrement du ticket.";
  }
  return "Échec de l’enregistrement du ticket.";
};

const TicketForm: React.FC<TicketFormProps> = ({ editingTicket, onSave, onCancel }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<TicketCategory | "">("");
  const [priority, setPriority] = useState<TicketPriority>("normale");
  const [status, setStatus] = useState<TicketStatus>("ouvert");
  const [errorMessage, setErrorMessage] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(editingTicket?.title ?? "");
    setDescription(editingTicket?.description ?? "");
    setCategory(editingTicket?.category ?? "");
    setPriority(editingTicket?.priority ?? "normale");
    setStatus(editingTicket?.status ?? "ouvert");
    setErrorMessage("");
    setValidationMessage("");
  }, [editingTicket]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!title.trim() || !description.trim() || !category) {
      setValidationMessage("Le titre, la description et la catégorie sont requis.");
      return;
    }

    setErrorMessage("");
    setValidationMessage("");
    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
        status,
      });
      setTitle("");
      setDescription("");
      setCategory("");
      setPriority("normale");
      setStatus("ouvert");
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <aside className="ticket-form">
      <div className={`form-panel-heading${editingTicket ? " is-editing" : ""}`}>
        <div className="eyebrow">{editingTicket ? "Modification" : "Nouvelle demande"}</div>
        <h2 className="section-heading">{editingTicket ? "Modifier un ticket" : "Créer un ticket"}</h2>
        {editingTicket && <span className="editing-ticket-id">Ticket #{editingTicket._id.slice(-6)}</span>}
      </div>
      <form id="ticketForm" className="ticket-form-fields" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
        <label className="form-label" htmlFor="ticketTitle">Titre <span aria-hidden="true">*</span></label>
        <input
          className="form-control"
          type="text"
          id="ticketTitle"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
        </div>
        <div className="form-field">
        <label className="form-label" htmlFor="description">Description <span aria-hidden="true">*</span></label>
        <textarea
          className="form-control ticket-description-input"
          id="description"
          name="description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
        </div>
        <div className="form-field">
        <label className="form-label" htmlFor="category">Catégorie <span aria-hidden="true">*</span></label>
        <select
          className="form-control"
          id="category"
          name="category"
          value={category}
          onChange={(event) => setCategory(event.target.value as TicketCategory | "")}
          required
        >
          <option value="">-- Choisir --</option>
          {categories.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        </div>
        <div className="form-field-row">
        <div className="form-field">
        <label className="form-label" htmlFor="priority">Priorité</label>
        <select className="form-control" id="priority" name="priority" value={priority} onChange={(event) => setPriority(event.target.value as TicketPriority)}>
          {priorities.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        </div>
        <div className="form-field">
        <label className="form-label" htmlFor="status">Statut</label>
        <select className="form-control" id="status" name="status" value={status} onChange={(event) => setStatus(event.target.value as TicketStatus)}>
          {statuses.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        </div>
        </div>
        {validationMessage && <p className="form-error" role="alert">{validationMessage}</p>}
        {errorMessage && <p className="form-error form-api-error" role="alert">{errorMessage}</p>}
        <div className="form-actions">
        <button type="submit" id="submitBtn" className="action-button primary" disabled={saving}>
          {saving ? "Enregistrement…" : editingTicket ? "Mettre à jour" : "Créer le ticket"}
        </button>
        {editingTicket && (
          <button type="button" className="action-button" onClick={onCancel} disabled={saving}>
            Annuler
          </button>
        )}
        </div>
      </form>
    </aside>
  );
};

export default TicketForm;
