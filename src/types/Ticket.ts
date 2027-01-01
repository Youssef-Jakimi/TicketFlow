export type TicketCategory =
  | "informatique"
  | "reseau"
  | "materiel"
  | "administratif";

export type TicketPriority = "basse" | "normale" | "haute" | "urgente";
export type TicketStatus = "ouvert" | "en-cours" | "resolu" | "ferme";

export interface Ticket {
  _id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
}

export type TicketInput = Pick<
  Ticket,
  "title" | "description" | "category" | "priority" | "status"
>;
