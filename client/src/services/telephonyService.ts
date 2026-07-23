import type { Telephony } from "../types/telephony";

const API_URL = import.meta.env.VITE_API_TELEPHONY;

export const fetchDataTelephony = async (): Promise<Telephony> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Erro ao buscar dados de Telefonia ${response.status}`);
  }

  return response.json();
};
