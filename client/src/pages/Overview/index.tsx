import style from "./Overview.module.scss";
import { Title } from "../../components/Title";
import { DashboardSection } from "../../components/DashboardSection";
import { KpiCard } from "../../components/KpiCard";
import {
  Clock,
  UserCheck,
  PhoneCall,
  PhoneOff,
  Ticket,
  TicketPlus,
  CircleCheck,
  Kanban,
  ClipboardList,
  SquareCheckBig,
  Target,
} from "lucide-react";

import { Container } from "../../components/Container";

const TELEPHONY_KPIS = [
  {
    id: "rec",
    label: "Recebidas",
    icon: <PhoneCall size={18} />,
    color: "pink",
    value: "27",
  },
  {
    id: "abd",
    label: "Abandonos",
    icon: <PhoneOff size={18} />,
    color: "yellow",
    value: "2%",
  },
  {
    id: "tme",
    label: "TME",
    icon: <Clock size={18} />,
    color: "green",
    value: "00:00:12",
  },
  {
    id: "tma",
    label: "TMA",
    icon: <UserCheck size={18} />,
    color: "purple",
    value: "00:00:12",
  },
];

const TICKETS_KPIS = [
  {
    id: "rec",
    label: "Tickets abertos",
    icon: <TicketPlus size={18} />,
    color: "neutral",
    value: "27",
  },
  {
    id: "abd",
    label: "Tickets fechados",
    icon: <SquareCheckBig size={18} />,
    color: "neutral",
    value: "2%",
  },
  {
    id: "tme",
    label: "Backlog",
    icon: <ClipboardList size={18} />,
    color: "neutral",
    value: "00:00:12",
  },
  {
    id: "tma",
    label: "FCR do dia",
    icon: <Target size={18} />,
    color: "neutral",
    value: "00:00:12",
  },
];

export const Overview = () => {
  return (
    <>
      <Container variantTitle="title">
        <Title label="Visão Geral" />
      </Container>

      <Container>
        <DashboardSection label="Chamados">
          {TICKETS_KPIS.map((kpi) => (
            <KpiCard
              key={kpi.id}
              variant={kpi.color}
              icon={kpi.icon}
              value={kpi.value}
              title={kpi.label}
            />
          ))}
        </DashboardSection>

        <DashboardSection label="Ligações do dia">
          {TELEPHONY_KPIS.map((kpi) => (
            <KpiCard
              key={kpi.id}
              variant={kpi.color}
              icon={kpi.icon}
              value={kpi.value}
              title={kpi.label}
            />
          ))}
        </DashboardSection>
      </Container>
    </>
  );
};
