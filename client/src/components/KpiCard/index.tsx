import type { ReactNode } from "react";
import style from "./KpiCard.module.scss";

interface KpiCardProps {
  value: string;
  title: string;
  icon: ReactNode;
  variant: string;
  footer?: ReactNode;
}

export const KpiCard = ({
  value,
  title,
  icon,
  variant,
  footer,
}: KpiCardProps) => {
  return (
    <>
      <div className={`${style.kpiCardContainer} ${style[variant]}`}>
        <div className={`${style.kpiIconContainer}  ${style[variant]}`}>
          {icon}
        </div>
        <span className={style.kpiTitle}>{title}</span>
        <span className={style.kpiCardValue}>{value}</span>
        <div className={style.footer}>{footer}</div>
      </div>
    </>
  );
};
