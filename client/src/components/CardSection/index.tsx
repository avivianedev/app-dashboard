import Variants from "../Skeleton";
import style from "./CardSection.module.scss";
import type { ReactNode } from "react";

interface CardSectionProps {
  label: string;
  children: ReactNode;
  background?: "default" | "purple";
  color?: "default" | "white";
  padding?: "default" | "none";
  isLoading?: boolean;
  span?: number;
  subtitle?: string;
}

export const CardSection = ({
  label,
  children,
  color = "default",
  background = "default",
  isLoading,
  padding = "default",
  span = 12,
  subtitle = "",
}: CardSectionProps) => {
  return (
    <div
      style={{ gridColumn: `span ${span}` }}
      className={`${style.cardSection} ${style[background]} ${style[padding]} glass-card`}
    >
      <div className={style.sectionTitle}>
        <h2 className={`${style.title} ${style[color]} `}>{label}</h2>
        <span className={style.subtitle}>{subtitle}</span>
      </div>

      <div className={`${style.cardWrapper}`}>
        {isLoading ? <Variants /> : children}
      </div>
    </div>
  );
};
