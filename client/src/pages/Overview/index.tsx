import { Title } from "../../components/Title";
import { CardSection } from "../../components/CardSection";
import { KpiCard } from "../../components/KpiCard";
import {
  Clock,
  UserCheck,
  PhoneCall,
  PhoneOff,
  TicketPlus,
  ClipboardList,
  SquareCheckBig,
  Target,
  RotateCw,
  Clock1,
  LoaderCircle,
} from "lucide-react";

import { Container } from "../../components/Container";
import { DefaultButton } from "../../components/DefaultButton";
import DonutChart from "../../components/Charts/DonutChart";
import PieChartComponent from "../../components/Charts/PieChart";
import SimpleBarChart from "../../components/Charts/BarChart";
import { Table } from "../../components/Table";
import GaugeChart from "../../components/Charts/Gauge";
import PieChartWithCenterLabel from "../../components/Charts/PieCenterLabel";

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
    value: "2%",
  },
  {
    id: "andamento",
    label: "Em andamento",
    icon: <LoaderCircle size={18} />,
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
        <Title label="Visão Geral" />
        <DefaultButton icon={<RotateCw color="#0b1e3d" />}></DefaultButton>
      </Container>
      {/* <LastUpdatedText /> */}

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

        <CardSection label="Ligações do dia">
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
        <CardSection label="Top 5 Categorias do dia">
          <PieChartComponent />
        </CardSection>

        <CardSection label="Atividades dos Operadores" minWidht="fluid">
          <SimpleBarChart />
        </CardSection>
      </Container>

      <Container>
        <CardSection label="Tickets abertos por tipo">
          <PieChartWithCenterLabel />
        </CardSection>
        <CardSection label="Consolidado - SLA">
          <DonutChart />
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
