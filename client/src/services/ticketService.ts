import type { DailyTickets } from "../types/tickets";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchDailyTickets = async (): Promise<DailyTickets[]> => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Erro ao conectar a API", error);
    return [];
  }
};
