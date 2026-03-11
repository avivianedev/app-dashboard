import { Clock, UserCheck, PhoneCall, PhoneOff } from "lucide-react";
import { KpiCard } from "../KpiCard";
import style from "./DashboardSection.module.scss";

interface DashboardSectionProps {
  label: string;
}

export const DashboardSection = ({ label }: DashboardSectionProps) => {
  return (
    <div className={style.dashboardSection}>
      <h2 className={style.sectionTitle}>{label}</h2>

      <div className={style.cardwrapper}>
        <KpiCard
          variant="pink"
          icon={<PhoneCall />}
          value="27"
          title="Lig. Recebidas"
        />
        <KpiCard
          variant="yellow"
          icon={<PhoneOff />}
          value="4%"
          title="Abandonos"
        />
        <KpiCard
          variant="green"
          icon={<Clock />}
          value="00:05:12"
          title="TMA"
        />
        <KpiCard
          variant="purple"
          icon={<UserCheck />}
          value="00:00:12"
          title="TME"
        />
      </div>
    </div>
  );
};
