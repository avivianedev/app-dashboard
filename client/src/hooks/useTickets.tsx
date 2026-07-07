import { useEffect, useState } from "react";
import type { DailyTickets } from "../types/tickets";
import { fetchDailyTickets } from "../services/ticketService";
import {
  getCategoryCounts,
  getClosedTickets,
  getNewTickets,
  getOpenTickets,
  getSlaAtRiskTickets,
} from "../utils/ticketUtils";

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

  const open = getOpenTickets(tickets);
  const closed = getClosedTickets(tickets);
  //const pending = getPendingTickets(tickets);
  const new_ticket = getNewTickets(tickets);
  const categoryCounts = getCategoryCounts(open);
  const sla_at_risk = getSlaAtRiskTickets(open);

  console.log("sla_risco", sla_at_risk);

  const top5 = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return {
    currentDate,
    top5,
    refresh,
    tickets,
    open,
    closed,
    isLoading,
    new_ticket,
    sla_at_risk,
  };
};
