import { FIELD_OPERATOR_GROUPS } from "../constants/operatorGroups";
import type { Tickets } from "../types/tickets";
import { isoToDateBR } from "./formattedDate";

const today_formatted = new Date().toLocaleDateString("pt-BR");

export const getOpenTickets = (tickets: Tickets[]) => {
  return tickets.filter((ticket) => {
    return isoToDateBR(ticket.creationDate) == today_formatted;
  });
};

export const getClosedTicketsBySD = (tickets: Tickets[]) => {
  return tickets
    .filter((ticket) => {
      if (ticket.completedDate) {
        return isoToDateBR(ticket.completedDate) == today_formatted;
      }
    })
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Fechado");
};

export const getClosedTickets = (tickets: Tickets[]) => {
  return tickets
    .filter((ticket) => {
      if (ticket.completedDate) {
        return isoToDateBR(ticket.completedDate) == today_formatted;
      }
    })
    .filter((ticket) => ticket.status == "Fechado");
};

export const getNewTickets = (tickets: Tickets[]) => {
  return tickets
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Novo");
};

export const getPendingTickets = (tickets: Tickets[]) => {
  return tickets
    .filter((ticket) => ticket.operatorGroup == "SC - Service Desk")
    .filter(
      (ticket) =>
        ticket.status == "Pendente fornecedor" ||
        ticket.status == "Pendente" ||
        ticket.status == "Pendente solicitante",
    );
};

export const getCategoryCounts = (openTickets: Tickets[]) => {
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

export const getSlaAtRiskTickets = (openTickets: Tickets[]) => {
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

const listOperatorGroup = FIELD_OPERATOR_GROUPS;

export const getClosedTicketsByField = (closed: Tickets[]) => {
  return closed.filter((ticket) =>
    listOperatorGroup.includes(ticket.operatorGroup),
  );
};

export const getAgingIncidents = (open: Tickets[]) => {
  return open
    .filter((ticket) => ticket.operatorGroup === "SC - Service Desk")
    .filter((ticket) => ticket.callType === "Incidente")
    .filter((ticket) => ticket.status !== "Fechado")

    .map((ticket) => {
      const now = new Date().getTime();
      const diffInHours =
        (now - new Date(ticket.creationDate).getTime()) / 1000 / 60 / 60;

      const agingObject = {
        number: ticket.number,
        subcategory: ticket.subcategory,
        diffInHours,
      };

      return agingObject;
    });
};
