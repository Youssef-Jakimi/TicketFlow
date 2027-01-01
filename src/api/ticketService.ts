import API from "./axiosInstance";
import { Ticket, TicketInput } from "../types/Ticket";

interface TicketResponse {
  success: boolean;
  data: Ticket;
}

interface TicketListResponse {
  success: boolean;
  data: Ticket[];
}

export const getTickets = async (): Promise<Ticket[]> => {
  const response = await API.get<TicketListResponse>("/tickets");
  return response.data.data;
};

export const createTicket = async (ticket: TicketInput): Promise<Ticket> => {
  const response = await API.post<TicketResponse>("/tickets", ticket);
  return response.data.data;
};

export const updateTicket = async (
  id: string,
  ticket: TicketInput,
): Promise<Ticket> => {
  const response = await API.put<TicketResponse>(`/tickets/${id}`, ticket);
  return response.data.data;
};

export const deleteTicket = async (id: string): Promise<void> => {
  await API.delete(`/tickets/${id}`);
};
