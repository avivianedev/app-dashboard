import style from "./Dashboard.module.scss";
import { Title } from "../../components/Title";
import { DashboardSection } from "../../components/DashboardSection";
import { KpiCard } from "../../components/KpiCard";
import { Clock, UserCheck, PhoneCall, PhoneOff } from "lucide-react";
import LineChartExample from "../../components/TicketsAnalysis";
import { useEffect, useState } from "react";
import { fetchTicketMetrics } from "../../services/ticketService";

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

export const Dashboard = () => {
  const [ticketData, setTicketData] = useState<[]>([]);

  const loadDashboardData = async () => {
    const result = await fetchTicketMetrics();
    console.log("Fetched metrics:", result);
    return setTicketData(result);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadDashboardData();
  }, []);

  return (
    <section className={style.dashboardContainer}>
      <Title label="Dashboard" />

      <div className={style.dashboardContent}>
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

        <DashboardSection label="Tickets no período">
          <LineChartExample isAnimationActive={true} data={ticketData} />
        </DashboardSection>
      </div>
    </section>
  );
};
