import style from "./CardSection.module.scss";
import type { ReactNode } from "react";

interface CardSectionProps {
  label: string;
  children: ReactNode;
  background?: "default" | "purple";
  color?: "default" | "white";
  minWidht?: "default" | "fluid";
}

export const CardSection = ({
  label,
  children,
  color = "default",
  background = "default",
  minWidht = "default",
}: CardSectionProps) => {
  return (
    <div
      className={`${style.cardSection} ${style[background]} ${style[minWidht]}`}
    >
      <h2 className={`${style.sectionTitle} ${style[color]}`}>{label}</h2>
      <div className={style.cardWrapper}>{children}</div>
    </div>
  );
};
