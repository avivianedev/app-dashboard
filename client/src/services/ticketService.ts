import type { Tickets } from "../types/tickets";

const API_URL = import.meta.env.VITE_API_TICKETS;
const API_URL_TYPES = import.meta.env.VITE_API_TYPES;

export const fetchDailyTickets = async (): Promise<Tickets[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Falha ao buscar tickets diários: ${response.status}`);
  }
  return response.json();
};

export const fetchTicketsByType = async () => {
  const response = await fetch(API_URL_TYPES);
  if (!response.ok) {
    throw new Error(`Falha ao buscar tickets por tipo: ${response.status}`);
  }
  return response.json();
};
