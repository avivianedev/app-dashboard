import { useEffect, useState } from "react";
import type { Tickets } from "../types/tickets";
import {
  fetchDailyTickets,
  fetchTicketsByType,
} from "../services/ticketService";
import {
  getCategoryCounts,
  getClosedTickets,
  getClosedTicketsByField,
  getClosedTicketsBySD,
  getNewTickets,
  getOpenTickets,
  getSlaAtRiskTickets,
} from "../utils/ticketUtils";

export const useTickets = () => {
  const [tickets, setTicket] = useState<Tickets[]>([]);
  const [callType, setcallType] = useState<Record<string, number>>({});
  const [currentDate, setCurrentDate] = useState("");
  const [isLoading, setisLoading] = useState(false);

  const loadTickets = async () => {
    try {
      setisLoading(true);
      const [response, callTypeCounts] = await Promise.all([
        fetchDailyTickets(),
        fetchTicketsByType(),
      ]);

      if (response.length > 0) {
        const newDate = new Date().toLocaleString();
        setCurrentDate(newDate);
        localStorage.setItem("currentDate", newDate);
        setTicket(response);
        setcallType(callTypeCounts);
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
  const closedBySD = getClosedTicketsBySD(tickets);
  const new_ticket = getNewTickets(tickets);
  const categoryCounts = getCategoryCounts(open);
  const sla_at_risk = getSlaAtRiskTickets(open);

  const top5 = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const closedByField = getClosedTicketsByField(closed);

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
    callType,
    closedBySD,
    closedByField,
  };
};
