const API_URL = import.meta.env.VITE_API_URL;

console.log("API_URL:", API_URL);

export const fetchTicketMetrics = async () => {
  const req = await fetch(API_URL);
  const data = await req.json();

  return data;
};
