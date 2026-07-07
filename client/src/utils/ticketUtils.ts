import type { DailyTickets } from "../types/tickets";
import { isoToDateBR } from "./formattedDate";

const today_formatted = new Date().toLocaleDateString("pt-BR");

console.log("today_formatted", today_formatted);

export const getOpenTickets = (tickets: DailyTickets[]) => {
  return tickets.filter((ticket) => {
    return isoToDateBR(ticket.creationDate) == today_formatted;
  });
};

export const getClosedTickets = (tickets: DailyTickets[]) => {
  return tickets
    .filter((ticket) => {
      if (ticket.completedDate) {
        return isoToDateBR(ticket.completedDate) == today_formatted;
      }
    })
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Fechado");
};

export const getNewTickets = (tickets: DailyTickets[]) => {
  return tickets
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Novo");
};

export const getPendingTickets = (tickets: DailyTickets[]) => {
  return tickets
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter(
      (ticket) =>
        ticket.status == "Pendente fornecedor" ||
        ticket.status == "Pendente" ||
        ticket.status == "Pendente solicitante",
    );
};

export const getCategoryCounts = (openTickets: DailyTickets[]) => {
  return openTickets.reduce(
    (acc, ticket) => {
      const category = ticket.subcategory;
      if (!category) return acc;
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );
};

export const getSlaAtRiskTickets = (openTickets: DailyTickets[]) => {
  return openTickets
    .filter((ticket) => ticket.status === "Novo")
    .filter((ticket) => {
      if (ticket.sla_target && ticket.operatorGroup === "SC - Service Desk") {
        const now = new Date().getTime();
        const sla_target = new Date(ticket.sla_target).getTime();
        const diff_minutes = (sla_target - now) / 1000 / 60;

        if (diff_minutes <= 30 || diff_minutes < 0) {
          return sla_target;
        }
      }
    });
};
