import { useEffect, useState } from "react";
import type { DailyTickets } from "../types/tickets";
import { fetchDailyTickets } from "../services/ticketService";
import { formattedDate } from "../utils/formattedDate";

export const useTickets = () => {
  const [tickets, setTicket] = useState<DailyTickets[]>([]);
  const [currentDate, setCurrentDate] = useState("");
  const [isLoading, setisLoading] = useState(false);

  const loadTickets = async () => {
    try {
      setisLoading(true);
      const response = await fetchDailyTickets();
      if (response.length > 0) {
        const newDate = new Date().toLocaleString();
        setCurrentDate(newDate);
        localStorage.setItem("currentDate", newDate);
        setTicket(response);
        setisLoading(false);
      }
    } catch (error) {
      console.log("Erro ao conectar a API", error);

      return false;
    }
    setisLoading(false);
  };

  const refresh = async () => {
    loadTickets();
  };

  useEffect(() => {
    const getIncidente = async () => {
      loadTickets();
    };

    getIncidente();
  }, []);

  const today = new Date();
  const date_formatted = formattedDate(today.toLocaleDateString("pt-BR"));

  const closed = tickets
    .filter((ticket) => {
      if (ticket.completedDate) {
        return formattedDate(ticket.completedDate) == date_formatted;
      }
    })
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Fechado");

  const pending = tickets
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter(
      (ticket) =>
        ticket.status == "Pendente fornecedor" ||
        ticket.status == "Pendente" ||
        ticket.status == "Pendente solicitante",
    );

  const new_ticket = tickets
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Novo");

  const open = tickets.filter(
    (ticket) => formattedDate(ticket.creationDate) == date_formatted,
  );

  const categoryCounts = open.reduce(
    (acc, ticket) => {
      const category = ticket.subcategory;
      if (!category) return acc;
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const top5 = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const total_closed = closed.length;
  const total_open = open.length;
  const total_pending = pending.length;
  const total_new_tickets = new_ticket.length;

  return {
    currentDate,
    top5,
    total_closed,
    total_open,
    total_pending,
    total_new_tickets,
    refresh,
    tickets,
    open,
    closed,
    isLoading,
  };
};
