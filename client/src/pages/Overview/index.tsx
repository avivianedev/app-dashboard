import { useEffect, useState } from "react";
import { CardSection } from "../../components/CardSection";
import { KpiCard } from "../../components/KpiCard";
import {
  Clock,
  UserCheck,
  PhoneCall,
  PhoneOff,
  TicketPlus,
  SquareCheckBig,
  Clock1,
  Plus,
} from "lucide-react";

import { Container } from "../../components/Container";
import PieChartComponent from "../../components/Charts/PieChart";
import SimpleBarChart from "../../components/Charts/BarChart";
import { Table } from "../../components/Table";
import PieChartWithCenterLabel from "../../components/Charts/PieCenterLabel";
import RadialBar from "../../components/Charts/RadialBar";
import { PageHeader } from "../../components/PageHeader";
import { fetchDailyTickets } from "../../services/ticketService";
import type { DailyTickets } from "../../types/tickets";
import { formattedDate } from "../../utils/formattedDate";

const TELEPHONY_KPIS = [
  {
    id: "rec",
    label: "Recebidas",
    icon: <PhoneCall size={18} />,
    color: "blueNeutro",
    value: "27",
  },
  {
    id: "abd",
    label: "Abandonos",
    icon: <PhoneOff size={18} />,
    color: "redNegative",
    value: "2%",
  },
  {
    id: "tme",
    label: "TME",
    icon: <Clock size={18} />,
    color: "attention",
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

export const Overview = () => {
  const [tickets, setTicket] = useState<DailyTickets[]>([]);

  useEffect(() => {
    const getIncidente = async () => {
      const retorno_api = await fetchDailyTickets();
      setTicket(retorno_api);
    };

    getIncidente();
  }, []);

  const today = new Date();
  const date_farmatted = today.toLocaleDateString("pt-BR");

  const fechados = tickets
    .filter((ticket) => {
      if (ticket.data_encerramento) {
        return formattedDate(ticket.data_encerramento) == date_farmatted;
      }
    })
    .filter((ticket) => ticket.fila_responsavel == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Fechado");

  const pendentes = tickets
    .filter((ticket) => ticket.fila_responsavel == "SC - Service Desk")
    .filter(
      (ticket) =>
        ticket.status == "Pendente fornecedor" ||
        ticket.status == "Pendente" ||
        ticket.status == "Pendente solicitante",
    );

  const novo = tickets
    .filter((ticket) => ticket.fila_responsavel == "SC - Service Desk")
    .filter((ticket) => ticket.status == "Novo");

  const abertos = tickets.filter(
    (ticket) => formattedDate(ticket.data_criacao) == date_farmatted,
  );

  const total_fechados = fechados.length;
  const total_novo = novo.length;
  const total_pendentes = pendentes.length;
  const total_abertos = abertos.length;

  const TICKETS_KPIS = [
    {
      id: "abertos",
      label: "Abertos",
      icon: <TicketPlus size={18} />,
      color: "neutral",
      value: total_abertos,
    },
    {
      id: "fechados",
      label: "Fechados",
      icon: <SquareCheckBig size={18} />,
      color: "neutral",
      value: total_fechados,
    },
    {
      id: "andamento",
      label: "Novo",
      icon: <Plus size={18} />,
      color: "neutral",
      value: total_novo,
    },
    {
      id: "Pendente",
      label: "Pendentes",
      icon: <Clock1 size={18} />,
      color: "neutral",
      value: total_pendentes,
    },
  ];

  return (
    <>
      <Container variantTitle="title">
        <PageHeader />
      </Container>

      <Container>
        <CardSection label="Chamados">
          {TICKETS_KPIS.map((kpi) => (
            <KpiCard
              key={kpi.id}
              variant={kpi.color}
              icon={kpi.icon}
              value={kpi.value}
              title={kpi.label}
            />
          ))}
        </CardSection>

        <CardSection label="Telefonia">
          {TELEPHONY_KPIS.map((kpi) => (
            <KpiCard
              key={kpi.id}
              variant={kpi.color}
              icon={kpi.icon}
              value={kpi.value}
              title={kpi.label}
            />
          ))}
        </CardSection>
      </Container>

      <Container>
        <CardSection label="Principais Categorias do dia">
          <PieChartComponent />
        </CardSection>

        <CardSection label="Chamados por Operador" minWidth="fluid">
          <SimpleBarChart />
        </CardSection>
      </Container>

      <Container>
        <CardSection label="Chamados por Tipo">
          <PieChartWithCenterLabel />
        </CardSection>
        <CardSection label="Absorção N1">
          <RadialBar />
        </CardSection>
        <CardSection
          label="Aging dos chamados - Incidentes"
          background="purple"
          color="white"
        >
          <Table />
        </CardSection>
      </Container>
    </>
  );
};
