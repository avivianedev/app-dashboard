import style from "./DashboardSection.module.scss";
import type { ReactNode } from "react";

interface DashboardSectionProps {
  label: string;
  children: ReactNode;
}

export const DashboardSection = ({
  label,
  children,
}: DashboardSectionProps) => {
  return (
    <div className={style.dashboardSection}>
      <h2 className={style.sectionTitle}>{label}</h2>
      <div className={style.cardWrapper}>{children}</div>
    </div>
  );
};
