import type { Tickets } from "../types/tickets";

const API_URL = import.meta.env.VITE_API_URL;
const API_URL_TYPES = import.meta.env.VITE_API_TYPES;

export const fetchDailyTickets = async (): Promise<Tickets[]> => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Erro ao conectar a API", error);
    return [];
  }
};

export const fetchTicketsByType = async () => {
  try {
    const response = await fetch(API_URL_TYPES);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Erro ao conectar a API", error);
    return [];
  }
};
