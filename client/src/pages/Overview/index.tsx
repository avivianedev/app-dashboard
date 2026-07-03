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
import { useTickets } from "../../hooks/useTickets";

export const Overview = () => {
  const {
    total_closed,
    total_open,
    total_pending,
    total_new_tickets,
    refresh,
    isLoading,
  } = useTickets();

  const TICKETS_KPIS = [
    {
      id: "abertos",
      label: "Abertos",
      icon: <TicketPlus size={18} className="icon-ticket" />,
      color: "neutral",
      value: total_open,
    },
    {
      id: "fechados",
      label: "Fechados",
      icon: <SquareCheckBig size={18} className="icon-ticket" />,
      color: "neutral",
      value: total_closed,
    },
    {
      id: "andamento",
      label: "Novo",
      icon: <Plus size={18} className="icon-ticket" />,
      color: "neutral",
      value: total_new_tickets,
    },
    {
      id: "Pendente",
      label: "Pendentes",
      icon: <Clock1 size={18} className="icon-ticket" />,
      color: "neutral",
      value: total_pending,
    },
  ];

  const TELEPHONY_KPIS = [
    {
      id: "rec",
      label: "Recebidas",
      icon: <PhoneCall size={18} className="icon-phone color1" />,
      color: "blueNeutro",
      value: "27",
    },
    {
      id: "abd",
      label: "Abandonos",
      icon: <PhoneOff size={18} className="icon-phone color2" />,
      color: "redNegative",
      value: "2%",
    },
    {
      id: "tme",
      label: "TME",
      icon: <Clock size={18} className="icon-phone color3" />,
      color: "attention",
      value: "00:00:12",
    },
    {
      id: "tma",
      label: "TMA",
      icon: <UserCheck size={18} className="icon-phone color4" />,
      color: "purple",
      value: "00:00:12",
    },
  ];

  return (
    <>
      <Container variantTitle="title">
        <PageHeader onRefresh={refresh} isLoading={isLoading} />
      </Container>

      <Container>
        <CardSection label="Chamados">
          {TICKETS_KPIS.map((kpi) => (
            <KpiCard
              key={kpi.id}
              variant={kpi.color}
              icon={kpi.icon}
              value={kpi.value.toString()}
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
