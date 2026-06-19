import { Heading } from "../../components/Heading";
import { CardSection } from "../../components/CardSection";
import { KpiCard } from "../../components/KpiCard";
import {
  Clock,
  UserCheck,
  PhoneCall,
  PhoneOff,
  TicketPlus,
  SquareCheckBig,
  RotateCw,
  Clock1,
  Plus,
} from "lucide-react";

import { Container } from "../../components/Container";
import { DefaultButton } from "../../components/DefaultButton";
import PieChartComponent from "../../components/Charts/PieChart";
import SimpleBarChart from "../../components/Charts/BarChart";
import { Table } from "../../components/Table";
import PieChartWithCenterLabel from "../../components/Charts/PieCenterLabel";
import RadialBar from "../../components/Charts/RadialBar";
import { PageHeader } from "../../components/PageHeader";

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

const TICKETS_KPIS = [
  {
    id: "abertos",
    label: "Abertos",
    icon: <TicketPlus size={18} />,
    color: "neutral",
    value: "27",
  },
  {
    id: "fechados",
    label: "Fechados",
    icon: <SquareCheckBig size={18} />,
    color: "neutral",
    value: "36",
  },
  {
    id: "andamento",
    label: "Novo",
    icon: <Plus size={18} />,
    color: "neutral",
    value: "5",
  },
  {
    id: "Pendente",
    label: "Pendentes",
    icon: <Clock1 size={18} />,
    color: "neutral",
    value: "12",
  },
];

export const Overview = () => {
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
