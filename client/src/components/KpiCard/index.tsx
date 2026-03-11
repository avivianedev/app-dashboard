import type { ReactNode } from "react";
import style from "./KpiCard.module.scss";

interface KpiCardProps {
  value: string;
  title: string;
  icon: ReactNode;
  variant: "pink" | "yellow" | "green" | "purple";
}

export const KpiCard = ({ value, title, icon, variant }: KpiCardProps) => {
  return (
    <>
      <div className={`${style.kpiCardContainer} ${style[variant]}`}>
        <div className={`${style.kpiIconContainer}  ${style[variant]}`}>
          {icon}
        </div>
        <span className={style.kpiCardValue}>{value}</span>
        <span className={style.kpiTitle}>{title}</span>
      </div>
    </>
  );
};
