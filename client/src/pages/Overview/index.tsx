import { CardSection } from "../../components/CardSection";
import { KpiCard } from "../../components/KpiCard";
import {
  Clock,
  UserCheck,
  PhoneCall,
  PhoneOff,
  TicketPlus,
  SquareCheckBig,
  Plus,
  AlertTriangle,
} from "lucide-react";

import { Container } from "../../components/Container";
import PieChartComponent from "../../components/Charts/PieChart";
import SimpleBarChart from "../../components/Charts/BarChart";
import { Table } from "../../components/Table";
import PieChartWithCenterLabel from "../../components/Charts/PieCenterLabel";
import RadialBar from "../../components/Charts/RadialBar";
import { PageHeader } from "../../components/PageHeader";
import { useTickets } from "../../hooks/useTickets";
import { useTelephony } from "../../hooks/useTelephony";
import { calculateAvgAbandoneds } from "../../utils/telephonyUtils";
import { convertTimeDifference } from "../../utils/formattedDate";

export const Overview = () => {
  const {
    sla_at_risk,
    refresh,
    isLoading,
    open,
    new_ticket,
    top5,
    callType,
    closedBySD,
    closedByField,
    topAging,
  } = useTickets();

  const dataTelephony = useTelephony();

  const diff_minutes = dataTelephony
    ? convertTimeDifference(dataTelephony.updated_at)
    : null;

  const TICKETS_KPIS = [
    {
      id: "abertos",
      label: "Abertos",
      icon: <TicketPlus size={18} className="icon-ticket" />,
      color: "neutral",
      value: open.length,
    },
    {
      id: "fechados",
      label: "Fechados",
      icon: <SquareCheckBig size={18} className="icon-ticket" />,
      color: "neutral",
      value: closedBySD.length,
    },
    {
      id: "andamento",
      label: "Novo",
      icon: <Plus size={18} className="icon-ticket" />,
      color: "neutral",
      value: new_ticket.length,
    },
    {
      id: "Sla",
      label: "SLA em Risco",
      icon: <AlertTriangle size={18} className="icon-ticket" />,
      color: "neutral",
      value: sla_at_risk.length,
    },
  ];

  const TELEPHONY_KPIS = [
    {
      id: "rec",
      label: "Recebidas",
      icon: <PhoneCall size={18} className="icon-phone color1" />,
      color: "blueNeutro",
      value: dataTelephony?.received,
    },
    {
      id: "abd",
      label: "Abandonos",
      icon: <PhoneOff size={18} className="icon-phone color2" />,
      color: "redNegative",
      value: dataTelephony
        ? calculateAvgAbandoneds(
            dataTelephony.abandoned,
            dataTelephony.received,
          )
        : null,
    },
    {
      id: "tme",
      label: "TME",
      icon: <Clock size={18} className="icon-phone color3" />,
      color: "attention",
      value: dataTelephony?.avg_tme,
    },
    {
      id: "tma",
      label: "TMA",
      icon: <UserCheck size={18} className="icon-phone color4" />,
      color: "purple",
      value: dataTelephony?.avg_tma,
    },
  ];

  return (
    <>
      <Container variantTitle="title">
        <PageHeader onRefresh={refresh} isLoading={isLoading} />
      </Container>

      <Container>
        <CardSection label="Chamados" span={6}>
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

        <CardSection
          label="Telefonia"
          span={6}
          subtitle={
            diff_minutes !== null
              ? `Atualizado há ${Math.round(diff_minutes)} min`
              : "..."
          }
        >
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
        <CardSection
          label="Principais Categorias do dia"
          isLoading={isLoading}
          padding="none"
          span={4}
        >
          <PieChartComponent data={top5} />
        </CardSection>

        <CardSection
          label="Chamados por Operador"
          isLoading={isLoading}
          padding="none"
          span={8}
        >
          <SimpleBarChart dataOpen={open} dataClosed={closedBySD} />
        </CardSection>
      </Container>

      <Container>
        <CardSection
          label="Chamados por Tipo"
          isLoading={isLoading}
          padding="none"
          span={4}
        >
          <PieChartWithCenterLabel callType={callType} />
        </CardSection>
        <CardSection
          label="Absorção N1"
          isLoading={isLoading}
          padding="none"
          span={4}
        >
          <RadialBar dataSD={closedBySD} dataField={closedByField} />
        </CardSection>
        <CardSection
          label="Aging dos chamados - Incidentes"
          background="purple"
          color="white"
          isLoading={isLoading}
          padding="none"
          span={4}
        >
          <Table tickets={topAging} />
        </CardSection>
      </Container>
    </>
  );
};
