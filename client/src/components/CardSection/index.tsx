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
}

export const CardSection = ({
  label,
  children,
  color = "default",
  background = "default",
  isLoading,
  padding = "default",
  span = 12,
}: CardSectionProps) => {
  return (
    <div
      style={{ gridColumn: `span ${span}` }}
      className={`${style.cardSection} ${style[background]} ${style[padding]}  glass-card`}
    >
      <h2 className={`${style.sectionTitle} ${style[color]}`}>{label}</h2>
      <div className={`${style.cardWrapper}`}>
        {isLoading ? <Variants /> : children}
      </div>
    </div>
  );
};
