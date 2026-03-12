import { Clock, UserCheck, PhoneCall, PhoneOff } from "lucide-react";
import { KpiCard } from "../KpiCard";
import style from "./DashboardSection.module.scss";

interface DashboardSectionProps {
  label: string;
}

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

export const DashboardSection = ({ label }: DashboardSectionProps) => {
  return (
    <div className={style.dashboardSection}>
      <h2 className={style.sectionTitle}>{label}</h2>

      <div className={style.cardWrapper}>
        {TELEPHONY_KPIS.map((kpi) => (
          <KpiCard
            key={kpi.id}
            variant={kpi.color}
            icon={kpi.icon}
            value={kpi.value}
            title={kpi.label}
          />
        ))}
      </div>
    </div>
  );
};
