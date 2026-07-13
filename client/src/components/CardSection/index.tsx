import Variants from "../Skeleton";
import style from "./CardSection.module.scss";
import type { ReactNode } from "react";

interface CardSectionProps {
  label: string;
  children: ReactNode;
  background?: "default" | "purple";
  color?: "default" | "white";
  minWidth?: "default" | "fluid";
  padding?: "default" | "none";
  isLoading?: boolean;
}

export const CardSection = ({
  label,
  children,
  color = "default",
  background = "default",
  minWidth = "default",
  isLoading,
  padding = "default",
}: CardSectionProps) => {
  return (
    <div
      className={`${style.cardSection} ${style[background]} ${style[minWidth]} ${style[padding]} glass-card`}
    >
      <h2 className={`${style.sectionTitle} ${style[color]}`}>{label}</h2>
      <div className={`${style.cardWrapper}`}>
        {isLoading ? <Variants /> : children}
      </div>
    </div>
  );
};
